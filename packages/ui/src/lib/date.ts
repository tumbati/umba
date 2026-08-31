import { format as fnsFormat, parse as fnsParse, isValid, startOfDay } from "date-fns";

/**
 * Render a `Date` as `yyyy-MM-dd` using its **local** components — not UTC.
 *
 * `date.toISOString().slice(0, 10)` shifts the day across timezones (a midnight-local
 * date in Africa/Blantyre becomes the previous day in UTC), which silently corrupts
 * any field stored as a pure date. Always use this for hidden form inputs.
 */
export function toLocalISODate(date: Date): string {
	const y = date.getFullYear();
	const m = String(date.getMonth() + 1).padStart(2, "0");
	const d = String(date.getDate()).padStart(2, "0");
	return `${y}-${m}-${d}`;
}

/** Parse a local `yyyy-MM-dd` string back to a Date at local midnight. */
export function fromLocalISODate(s: string): Date | null {
	const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(s);
	if (!m) return null;
	const d = new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3]));
	return isValid(d) ? d : null;
}

/**
 * Standard formats we try when parsing user-typed dates. Ordered most-specific first
 * so ambiguous inputs (`5/4/26`) get the same answer every time.
 */
export const DEFAULT_PARSE_FORMATS: ReadonlyArray<string> = [
	"yyyy-MM-dd",
	"yyyy/MM/dd",
	"MMM d, yyyy",
	"MMM d yyyy",
	"MMMM d, yyyy",
	"MMMM d yyyy",
	"d MMM yyyy",
	"d MMMM yyyy",
	"PPP",
	"MM/dd/yyyy",
	"M/d/yyyy",
	"dd/MM/yyyy",
	"d/M/yyyy",
	"dd-MM-yyyy",
	"d-M-yyyy",
];

export interface ParseDateOptions {
	formats?: ReadonlyArray<string>;
	reference?: Date;
}

/**
 * Try each format in order; return the first one that parses to a valid Date.
 * Empty / whitespace → `null` (intentional clear), unparseable → `null`.
 */
export function parseLocaleDate(input: string, opts: ParseDateOptions = {}): Date | null {
	const trimmed = input.trim();
	if (!trimmed) return null;
	const formats = opts.formats ?? DEFAULT_PARSE_FORMATS;
	const ref = opts.reference ?? new Date();
	for (const fmt of formats) {
		const d = fnsParse(trimmed, fmt, ref);
		if (isValid(d)) return d;
	}
	return null;
}

/** Format a `Date` using a date-fns format string or a custom function. */
export function formatDate(date: Date, fmt: string | ((d: Date) => string) = "PPP"): string {
	return typeof fmt === "function" ? fmt(date) : fnsFormat(date, fmt);
}

export interface DatePreset {
	label: string;
	value: Date;
}

export interface DateRangePreset {
	label: string;
	value: { from: Date; to: Date };
}

/** Standard date-range presets, computed lazily so "today" reflects the current day. */
export function standardRangePresets(now: Date = new Date()): DateRangePreset[] {
	const today = startOfDay(now);
	const yesterday = new Date(today);
	yesterday.setDate(today.getDate() - 1);

	const last7Start = new Date(today);
	last7Start.setDate(today.getDate() - 6);

	const last30Start = new Date(today);
	last30Start.setDate(today.getDate() - 29);

	const thisMonthStart = new Date(today.getFullYear(), today.getMonth(), 1);
	const lastMonthStart = new Date(today.getFullYear(), today.getMonth() - 1, 1);
	const lastMonthEnd = new Date(today.getFullYear(), today.getMonth(), 0);

	return [
		{ label: "Today", value: { from: today, to: today } },
		{ label: "Yesterday", value: { from: yesterday, to: yesterday } },
		{ label: "Last 7 days", value: { from: last7Start, to: today } },
		{ label: "Last 30 days", value: { from: last30Start, to: today } },
		{ label: "This month", value: { from: thisMonthStart, to: today } },
		{ label: "Last month", value: { from: lastMonthStart, to: lastMonthEnd } },
	];
}

/** Build a react-day-picker matcher from optional min / max bounds. */
export function disabledMatcher(
	min?: Date,
	max?: Date,
): { before: Date } | { after: Date } | Array<{ before: Date } | { after: Date }> | undefined {
	const m: Array<{ before: Date } | { after: Date }> = [];
	if (min) m.push({ before: min });
	if (max) m.push({ after: max });
	if (m.length === 0) return undefined;
	if (m.length === 1) return m[0];
	return m;
}
