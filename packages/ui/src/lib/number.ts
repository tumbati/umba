/**
 * Locale-aware number formatting helpers.
 *
 * `formatLiveNumber` is the workhorse: it produces a *display* string that mirrors
 * the user's in-progress input (preserves trailing decimal sep, leading zeros after
 * a sign etc.) but with thousand separators re-applied on every keystroke.
 *
 * `formatSettledNumber` is the canonical "blur" formatter — full Intl format,
 * may pad zeros to `minimumFractionDigits`.
 *
 * `parseLocaleNumber` is the inverse, used for prop sync and final emit.
 */

export interface LocaleSeparators {
	group: string;
	decimal: string;
}

export function getLocaleSeparators(locale?: string): LocaleSeparators {
	const parts = new Intl.NumberFormat(locale).formatToParts(12345.6);
	return {
		group: parts.find((p) => p.type === "group")?.value ?? ",",
		decimal: parts.find((p) => p.type === "decimal")?.value ?? ".",
	};
}

export interface LiveFormatOptions {
	locale?: string;
	thousandSeparator?: boolean;
	maxFractionDigits?: number;
	allowNegative?: boolean;
}

export interface LiveFormatResult {
	/** Display string to put back in the input. */
	formatted: string;
	/** The numeric value if the input parses to one; null while transient ("-", ".", "-.") or empty. */
	numeric: number | null;
}

/**
 * Take whatever raw text the user has in the input, normalise it, and produce
 * a re-formatted version that preserves in-progress state (trailing ".", leading 0.).
 */
export function formatLiveNumber(raw: string, opts: LiveFormatOptions = {}): LiveFormatResult {
	const { locale, thousandSeparator = true, maxFractionDigits = 20, allowNegative = true } = opts;
	const { group, decimal } = getLocaleSeparators(locale);

	let s = raw;
	// strip all whitespace flavours (regular space, nbsp, narrow nbsp — French / German group sep)
	s = s.replace(/[\s  ]/g, "");
	// strip grouping separator (if it's not the same char as the decimal)
	if (group && group !== decimal) s = s.split(group).join("");
	// unify the decimal separator to "."
	if (decimal !== ".") s = s.split(decimal).join(".");
	if (!allowNegative) s = s.replace(/-/g, "");
	// keep only digits, "." and "-"
	s = s.replace(/[^\d.-]/g, "");
	// "-" only allowed at position 0
	s = s.replace(/(?!^)-/g, "");
	// only one "."
	const firstDot = s.indexOf(".");
	if (firstDot !== -1) {
		s = `${s.slice(0, firstDot + 1)}${s.slice(firstDot + 1).replace(/\./g, "")}`;
	}

	// transient states — return as-is, numeric is null
	if (s === "" || s === "-" || s === "." || s === "-.") {
		return { formatted: s, numeric: null };
	}

	const negative = s.startsWith("-");
	const body = negative ? s.slice(1) : s;
	const hasDot = body.includes(".");
	let [intPart, fracPart = ""] = body.split(".");

	// strip leading zeros except the last one (so user can still type "0.5")
	intPart = intPart.replace(/^0+(?=\d)/, "");
	if (intPart === "") intPart = "0";

	// clamp fractional length
	if (maxFractionDigits >= 0) fracPart = fracPart.slice(0, maxFractionDigits);

	const intFormatted = thousandSeparator
		? new Intl.NumberFormat(locale, { useGrouping: true, maximumFractionDigits: 0 }).format(Number(intPart))
		: intPart;

	const formatted = `${negative ? "-" : ""}${intFormatted}${hasDot ? decimal + fracPart : ""}`;

	const numericStr = `${negative ? "-" : ""}${intPart}${hasDot && fracPart ? `.${fracPart}` : ""}`;
	const numeric = Number(numericStr);
	return { formatted, numeric: Number.isFinite(numeric) ? numeric : null };
}

export interface SettledFormatOptions {
	locale?: string;
	thousandSeparator?: boolean;
	minimumFractionDigits?: number;
	maximumFractionDigits?: number;
	currency?: string;
}

export function formatSettledNumber(n: number | null | undefined, opts: SettledFormatOptions = {}): string {
	if (n === null || n === undefined || !Number.isFinite(n)) return "";
	const { locale, thousandSeparator = true, minimumFractionDigits, maximumFractionDigits, currency } = opts;
	if (currency) {
		return new Intl.NumberFormat(locale, {
			style: "currency",
			currency,
			useGrouping: thousandSeparator,
			minimumFractionDigits,
			maximumFractionDigits,
		}).format(n);
	}
	return new Intl.NumberFormat(locale, {
		useGrouping: thousandSeparator,
		minimumFractionDigits,
		maximumFractionDigits,
	}).format(n);
}

/** Parse a locale-formatted string back to a number. Returns null when it doesn't parse. */
export function parseLocaleNumber(s: string, locale?: string): number | null {
	const { numeric } = formatLiveNumber(s, { locale });
	return numeric;
}

export function clamp(n: number, min?: number, max?: number): number {
	let out = n;
	if (typeof min === "number" && out < min) out = min;
	if (typeof max === "number" && out > max) out = max;
	return out;
}

/**
 * Count digit characters in `s` up to (but not including) `end`.
 * Used to translate caret positions between the user's raw input and the re-formatted string.
 */
export function countDigitsBefore(s: string, end: number): number {
	let n = 0;
	const stop = Math.min(end, s.length);
	for (let i = 0; i < stop; i++) {
		if (s.charCodeAt(i) >= 48 && s.charCodeAt(i) <= 57) n++;
	}
	return n;
}

/** Return the offset *after* the `target`-th digit in `s` (or s.length if fewer digits). */
export function caretAfterDigits(s: string, target: number): number {
	if (target <= 0) {
		// keep caret in front of the first digit (after a leading sign)
		const idx = s.search(/\d/);
		return idx === -1 ? s.length : idx;
	}
	let count = 0;
	for (let i = 0; i < s.length; i++) {
		if (s.charCodeAt(i) >= 48 && s.charCodeAt(i) <= 57) {
			count++;
			if (count === target) return i + 1;
		}
	}
	return s.length;
}
