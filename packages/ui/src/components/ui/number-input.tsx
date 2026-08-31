"use client";

import * as React from "react";
import {
	caretAfterDigits,
	clamp,
	countDigitsBefore,
	formatLiveNumber,
	formatSettledNumber,
	parseLocaleNumber,
} from "../../lib/number";
import { cn } from "../../lib/utils";

export interface NumberInputProps
	extends Omit<
		React.InputHTMLAttributes<HTMLInputElement>,
		"onChange" | "value" | "defaultValue" | "min" | "max" | "step" | "type" | "prefix"
	> {
	value?: number | null;
	/** Initial value for uncontrolled use. Ignored once `value` is provided. */
	defaultValue?: number | null;
	onChange?: (next: number | null) => void;
	/** BCP-47 locale; defaults to the runtime's default (browser). */
	locale?: string;
	/** Render with currency symbol via Intl on blur. e.g. "MWK", "USD". */
	currency?: string;
	thousandSeparator?: boolean;
	allowNegative?: boolean;
	/** Max decimal places allowed; 0 = integers only. Default 2. */
	decimalPlaces?: number;
	/** Pad to at least this many fractional digits in the *settled* (blurred) display. */
	minDecimalPlaces?: number;
	min?: number;
	max?: number;
	/** Step for ArrowUp/ArrowDown. Shift × 10. Default 1. */
	step?: number;
	prefix?: React.ReactNode;
	suffix?: React.ReactNode;
	/** Disable wheel-to-change (default true — wheel events blur instead). */
	disableWheel?: boolean;
	label?: string;
	description?: React.ReactNode;
	error?: string;
	containerClassName?: string;
}

/**
 * Locale-aware, caret-stable number input.
 *
 * - Formats as the user types (thousand separators inserted on every keystroke).
 * - Preserves caret position by counting digits, not characters.
 * - Preserves in-progress decimal entry (`12.`, `0.05`).
 * - Clamps to [min, max] on blur — never blocks keystrokes mid-typing.
 * - Arrow keys nudge by `step` (Shift × 10).
 * - Wheel events blur instead of mutating value.
 * - `value` / `onChange` deal in numbers (`null` = empty); display is the locale-formatted string.
 */
export const NumberInput = React.forwardRef<HTMLInputElement, NumberInputProps>(function NumberInput(
	{
		value,
		defaultValue,
		onChange,
		locale,
		currency,
		thousandSeparator = true,
		allowNegative = true,
		decimalPlaces = 2,
		minDecimalPlaces,
		min,
		max,
		step = 1,
		prefix,
		suffix,
		disableWheel = true,
		label,
		description,
		error,
		required,
		disabled,
		id,
		name,
		className,
		containerClassName,
		placeholder,
		onBlur,
		onFocus,
		onKeyDown,
		...rest
	},
	ref,
) {
	const reactId = React.useId();
	const inputId = id ?? `number-${reactId}`;
	const descId = description ? `${inputId}-desc` : undefined;
	const errId = error ? `${inputId}-error` : undefined;
	const hasError = Boolean(error);

	const innerRef = React.useRef<HTMLInputElement | null>(null);
	const setRefs = React.useCallback(
		(node: HTMLInputElement | null) => {
			innerRef.current = node;
			if (typeof ref === "function") ref(node);
			else if (ref) (ref as React.MutableRefObject<HTMLInputElement | null>).current = node;
		},
		[ref],
	);

	const [display, setDisplay] = React.useState<string>(() => {
		const initial = value ?? defaultValue;
		return initial === null || initial === undefined
			? ""
			: formatSettledNumber(initial, {
					locale,
					thousandSeparator,
					minimumFractionDigits: minDecimalPlaces,
					maximumFractionDigits: decimalPlaces,
					currency,
				});
	});
	const [focused, setFocused] = React.useState(false);
	const lastEmittedRef = React.useRef<number | null | undefined>(value ?? defaultValue ?? null);
	const pendingCaretRef = React.useRef<number | null>(null);

	// Sync from external `value` (controlled), unless it's the echo of what we just emitted
	// or the user is mid-edit (focused — never overwrite their keystrokes).
	React.useEffect(() => {
		if (value === undefined) return;
		if (focused) return;
		const next = value ?? null;
		if (next === lastEmittedRef.current) return;
		lastEmittedRef.current = next;
		setDisplay(
			next === null
				? ""
				: formatSettledNumber(next, {
						locale,
						thousandSeparator,
						minimumFractionDigits: minDecimalPlaces,
						maximumFractionDigits: decimalPlaces,
						currency,
					}),
		);
	}, [value, focused, locale, thousandSeparator, minDecimalPlaces, decimalPlaces, currency]);

	// Re-apply pending caret after React commits the new display value.
	React.useLayoutEffect(() => {
		if (pendingCaretRef.current !== null && innerRef.current) {
			const pos = pendingCaretRef.current;
			innerRef.current.setSelectionRange(pos, pos);
			pendingCaretRef.current = null;
		}
	}, [display]);

	function emit(next: number | null) {
		if (next === lastEmittedRef.current) return;
		lastEmittedRef.current = next;
		onChange?.(next);
	}

	function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
		const raw = e.target.value;
		const caret = e.target.selectionStart ?? raw.length;
		const digitsBefore = countDigitsBefore(raw, caret);

		const { formatted, numeric } = formatLiveNumber(raw, {
			locale,
			thousandSeparator,
			maxFractionDigits: decimalPlaces,
			allowNegative,
		});

		pendingCaretRef.current = caretAfterDigits(formatted, digitsBefore);
		setDisplay(formatted);
		emit(numeric);
	}

	function handleBlur(e: React.FocusEvent<HTMLInputElement>) {
		setFocused(false);
		let n = parseLocaleNumber(display, locale);
		if (n !== null) {
			n = clamp(n, min, max);
			setDisplay(
				formatSettledNumber(n, {
					locale,
					thousandSeparator,
					minimumFractionDigits: minDecimalPlaces,
					maximumFractionDigits: decimalPlaces,
					currency,
				}),
			);
			emit(n);
		} else {
			setDisplay("");
			emit(null);
		}
		onBlur?.(e);
	}

	function handleFocus(e: React.FocusEvent<HTMLInputElement>) {
		setFocused(true);
		onFocus?.(e);
	}

	function nudge(direction: 1 | -1, magnitude: number) {
		const current = parseLocaleNumber(display, locale) ?? 0;
		const next = clamp(current + direction * magnitude, min, max);
		const { formatted } = formatLiveNumber(String(next), {
			locale,
			thousandSeparator,
			maxFractionDigits: decimalPlaces,
			allowNegative,
		});
		setDisplay(formatted);
		emit(next);
	}

	function handleKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
		onKeyDown?.(e);
		if (e.defaultPrevented) return;
		if (e.key === "ArrowUp") {
			e.preventDefault();
			nudge(1, e.shiftKey ? step * 10 : step);
		} else if (e.key === "ArrowDown") {
			e.preventDefault();
			nudge(-1, e.shiftKey ? step * 10 : step);
		}
	}

	function handleWheel(e: React.WheelEvent<HTMLInputElement>) {
		if (!disableWheel) return; // Drop focus so the browser's native step-on-wheel can't fire either.
		(e.currentTarget as HTMLInputElement).blur();
	}

	return (
		<div className={cn("w-full", containerClassName)}>
			{label && (
				<label htmlFor={inputId} className="mb-1 block font-medium text-sm">
					{label}
					{required && <span className="text-destructive"> *</span>}
				</label>
			)}
			{description && (
				<p id={descId} className="mb-1 text-muted-foreground text-xs">
					{description}
				</p>
			)}

			<div
				className={cn(
					"flex h-10 w-full overflow-hidden rounded-lg border border-input bg-transparent transition-colors",
					"focus-within:border-ring focus-within:ring-3 focus-within:ring-ring/50",
					hasError &&
						"border-destructive ring-3 ring-destructive/20 focus-within:border-destructive focus-within:ring-destructive/20",
					disabled && "pointer-events-none cursor-not-allowed bg-input/50 opacity-50",
					"dark:bg-input/30 dark:disabled:bg-input/80",
					className,
				)}
			>
				{prefix !== undefined && prefix !== null && prefix !== "" && (
					<span
						className="flex select-none items-center pl-3 text-muted-foreground text-sm"
						aria-hidden
						onMouseDown={(e) => {
							// keep focus on the input when the addon is clicked
							e.preventDefault();
							innerRef.current?.focus();
						}}
					>
						{prefix}
					</span>
				)}
				<input
					ref={setRefs}
					id={inputId}
					name={name}
					type="text"
					inputMode={decimalPlaces > 0 ? "decimal" : "numeric"}
					autoComplete="off"
					aria-describedby={[descId, errId].filter(Boolean).join(" ") || undefined}
					aria-invalid={hasError || undefined}
					value={display}
					onChange={handleChange}
					onBlur={handleBlur}
					onFocus={handleFocus}
					onKeyDown={handleKeyDown}
					onWheel={handleWheel}
					disabled={disabled}
					required={required}
					placeholder={placeholder}
					className="h-full min-w-0 flex-1 bg-transparent px-3 text-base outline-none placeholder:text-muted-foreground md:text-sm"
					{...rest}
				/>
				{suffix !== undefined && suffix !== null && suffix !== "" && (
					<span
						className="flex select-none items-center pr-3 text-muted-foreground text-sm"
						aria-hidden
						onMouseDown={(e) => {
							e.preventDefault();
							innerRef.current?.focus();
						}}
					>
						{suffix}
					</span>
				)}
			</div>

			{error && (
				<p id={errId} className="mt-1 text-destructive text-xs">
					{error}
				</p>
			)}
		</div>
	);
});

NumberInput.displayName = "NumberInput";
