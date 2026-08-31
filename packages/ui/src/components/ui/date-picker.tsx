"use client";

import { CalendarIcon, XIcon } from "lucide-react";
import * as React from "react";
import {
	type DatePreset,
	type DateRangePreset,
	disabledMatcher,
	formatDate,
	parseLocaleDate,
	standardRangePresets,
	toLocalISODate,
} from "../../lib/date";
import { cn } from "../../lib/utils";
import { Button } from "./button";
import { Calendar } from "./calendar";
import { Popover, PopoverContent, PopoverTrigger } from "./popover";

type FormatLike = string | ((d: Date) => string);

const DEFAULT_FORMAT: FormatLike = "PPP";

// ───────────────────────────────────────────────────────────────────────────────
// Shared field chrome
// ───────────────────────────────────────────────────────────────────────────────

interface FieldChromeProps {
	label?: React.ReactNode;
	labelRight?: React.ReactNode;
	description?: React.ReactNode;
	error?: string;
	required?: boolean;
	fieldId: string;
	descId?: string;
	errId?: string;
	className?: string;
	labelClassName?: string;
	descriptionClassName?: string;
	errorClassName?: string;
	children: React.ReactNode;
}

function FieldChrome({
	label,
	labelRight,
	description,
	error,
	required,
	fieldId,
	descId,
	errId,
	className,
	labelClassName,
	descriptionClassName,
	errorClassName,
	children,
}: FieldChromeProps) {
	return (
		<div className={cn(label || description || error ? "space-y-1.5" : undefined, className)}>
			{label && (
				<div className="flex items-center justify-between">
					<label
						htmlFor={fieldId}
						className={cn(
							"flex select-none items-center gap-2 font-medium text-sm leading-none",
							labelClassName,
						)}
					>
						{label}
						{required && <span className="text-destructive"> *</span>}
					</label>
					{labelRight && <div className="text-xs">{labelRight}</div>}
				</div>
			)}
			{description && (
				<p id={descId} className={cn("text-muted-foreground text-xs", descriptionClassName)}>
					{description}
				</p>
			)}
			{children}
			{error && (
				<p id={errId} className={cn("text-destructive text-xs", errorClassName)}>
					{error}
				</p>
			)}
		</div>
	);
}

function PresetSidebar<T>({
	presets,
	onPick,
}: {
	presets: ReadonlyArray<{ label: string; value: T }>;
	onPick: (value: T) => void;
}) {
	if (!presets || presets.length === 0) return null;
	return (
		<div className="flex w-32 shrink-0 flex-col gap-0.5 border-input/40 border-r p-2">
			{presets.map((p) => (
				<Button
					key={p.label}
					type="button"
					variant="ghost"
					size="sm"
					className="h-7 justify-start px-2 font-normal text-xs"
					onClick={() => onPick(p.value)}
				>
					{p.label}
				</Button>
			))}
		</div>
	);
}

// ───────────────────────────────────────────────────────────────────────────────
// DatePicker — single date with typed input + calendar popover
// ───────────────────────────────────────────────────────────────────────────────

export interface DatePickerProps {
	value?: Date;
	defaultValue?: Date;
	onValueChange?: (date: Date | undefined) => void;
	placeholder?: string;
	label?: React.ReactNode;
	labelRight?: React.ReactNode;
	description?: React.ReactNode;
	error?: string;
	required?: boolean;
	disabled?: boolean;
	id?: string;
	name?: string;
	/** date-fns format string (e.g. `"PPP"`, `"yyyy-MM-dd"`) or a custom function. Default `"PPP"`. */
	format?: FormatLike;
	/** Formats tried when parsing the user's input. Defaults to a sensible multi-format list. */
	parseFormats?: ReadonlyArray<string>;
	min?: Date;
	max?: Date;
	/** Quick options shown alongside the calendar. */
	presets?: ReadonlyArray<DatePreset>;
	/** Show the clear (×) button when a value is set. Default true. */
	clearable?: boolean;
	className?: string;
	triggerClassName?: string;
	contentClassName?: string;
	labelClassName?: string;
	descriptionClassName?: string;
	errorClassName?: string;
}

/**
 * Date picker with a typed input and a popover calendar. Users can either click
 * to pick or type a date in any of several common formats (`yyyy-MM-dd`,
 * `MMM d, yyyy`, `M/d/yyyy`, …). Tries to parse on blur and on Enter; reverts to
 * the last committed value if the input is unparseable.
 *
 * Submits a TZ-safe `yyyy-MM-dd` string via the hidden `name` input — never UTC.
 */
function DatePicker({
	value,
	defaultValue,
	onValueChange,
	placeholder = "Pick a date",
	label,
	labelRight,
	description,
	error,
	required,
	disabled,
	id,
	name,
	format = DEFAULT_FORMAT,
	parseFormats,
	min,
	max,
	presets,
	clearable = true,
	className,
	triggerClassName,
	contentClassName,
	labelClassName,
	descriptionClassName,
	errorClassName,
}: DatePickerProps) {
	const generatedId = React.useId();
	const fieldId = id ?? generatedId;
	const descId = description ? `${fieldId}-desc` : undefined;
	const errId = error ? `${fieldId}-error` : undefined;

	const isControlled = value !== undefined;
	const [internal, setInternal] = React.useState<Date | undefined>(defaultValue);
	const current = isControlled ? value : internal;
	const [open, setOpen] = React.useState(false);

	// Editable text. Reflects `current` whenever the committed value changes externally,
	// but free to diverge while the user is mid-edit.
	const [text, setText] = React.useState(() => (current ? formatDate(current, format) : ""));
	const lastSyncedRef = React.useRef<Date | undefined>(current);
	React.useEffect(() => {
		if (current === lastSyncedRef.current) return;
		lastSyncedRef.current = current;
		setText(current ? formatDate(current, format) : "");
	}, [current, format]);

	const hasError = Boolean(error);
	const inputRef = React.useRef<HTMLInputElement | null>(null);

	function commit(next: Date | undefined) {
		lastSyncedRef.current = next;
		if (!isControlled) setInternal(next);
		onValueChange?.(next);
		setText(next ? formatDate(next, format) : "");
	}

	function tryParseAndCommit(): boolean {
		const trimmed = text.trim();
		if (!trimmed) {
			commit(undefined);
			return true;
		}
		const parsed = parseLocaleDate(trimmed, { formats: parseFormats });
		if (parsed) {
			commit(parsed);
			return true;
		}
		return false;
	}

	function handleInputKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
		if (e.key === "ArrowDown" && !open) {
			e.preventDefault();
			setOpen(true);
			return;
		}
		if (e.key === "Enter") {
			e.preventDefault();
			const ok = tryParseAndCommit();
			if (ok) setOpen(false);
			return;
		}
		if (e.key === "Escape" && open) {
			e.preventDefault();
			setText(current ? formatDate(current, format) : "");
			setOpen(false);
		}
	}

	function handleBlur() {
		// Don't fight the popover — defer the revert until after click-through resolves.
		setTimeout(() => {
			if (!inputRef.current || document.activeElement === inputRef.current) return;
			if (open) return; // user is interacting with the calendar
			const ok = tryParseAndCommit();
			if (!ok) setText(current ? formatDate(current, format) : "");
		}, 0);
	}

	return (
		<FieldChrome
			label={label}
			labelRight={labelRight}
			description={description}
			error={error}
			required={required}
			fieldId={fieldId}
			descId={descId}
			errId={errId}
			className={className}
			labelClassName={labelClassName}
			descriptionClassName={descriptionClassName}
			errorClassName={errorClassName}
		>
			<div
				className={cn(
					"flex h-10 w-full items-center rounded-md border border-input bg-transparent transition-colors",
					"focus-within:border-ring focus-within:ring-3 focus-within:ring-ring/50",
					hasError && "border-destructive ring-3 ring-destructive/20",
					disabled && "pointer-events-none cursor-not-allowed bg-input/50 opacity-50",
					"dark:bg-input/30",
					triggerClassName,
				)}
			>
				<input
					ref={inputRef}
					id={fieldId}
					name={undefined /* hidden input owns the form value to keep TZ-safety */}
					type="text"
					autoComplete="off"
					inputMode="numeric"
					value={text}
					placeholder={placeholder}
					disabled={disabled}
					required={required}
					aria-invalid={hasError || undefined}
					aria-describedby={[descId, errId].filter(Boolean).join(" ") || undefined}
					onChange={(e) => setText(e.target.value)}
					onKeyDown={handleInputKeyDown}
					onBlur={handleBlur}
					className="h-full min-w-0 flex-1 bg-transparent px-3 text-sm outline-none placeholder:text-muted-foreground"
				/>
				{clearable && current && !disabled && (
					<Button
						type="button"
						variant="ghost"
						size="icon"
						aria-label="Clear date"
						onClick={() => {
							commit(undefined);
							inputRef.current?.focus();
						}}
						className="mr-0.5 size-7 text-muted-foreground hover:text-foreground"
					>
						<XIcon className="size-3.5" />
					</Button>
				)}
				<Popover open={open} onOpenChange={setOpen}>
					<PopoverTrigger
						render={
							<Button
								type="button"
								variant="ghost"
								size="icon"
								aria-label="Open calendar"
								disabled={disabled}
								className="mr-1 size-7 text-muted-foreground"
							/>
						}
					>
						<CalendarIcon className="size-4" aria-hidden="true" />
					</PopoverTrigger>
					<PopoverContent align="end" className={cn("w-auto p-0", contentClassName)}>
						<div className="flex">
							{presets && presets.length > 0 && (
								<PresetSidebar
									presets={presets}
									onPick={(d) => {
										commit(d);
										setOpen(false);
									}}
								/>
							)}
							<Calendar
								mode="single"
								selected={current}
								defaultMonth={current ?? min ?? undefined}
								onSelect={(d) => {
									commit(d);
									setOpen(false);
								}}
								disabled={disabledMatcher(min, max)}
								autoFocus
							/>
						</div>
					</PopoverContent>
				</Popover>
			</div>

			{name && <input type="hidden" name={name} value={current ? toLocalISODate(current) : ""} />}
		</FieldChrome>
	);
}

// ───────────────────────────────────────────────────────────────────────────────
// DateRangePicker — typed From/To + range calendar + standard presets
// ───────────────────────────────────────────────────────────────────────────────

export interface DateRange {
	from?: Date;
	to?: Date;
}

export interface DateRangePickerProps {
	value?: DateRange;
	defaultValue?: DateRange;
	onValueChange?: (range: DateRange | undefined) => void;
	placeholder?: string;
	label?: React.ReactNode;
	labelRight?: React.ReactNode;
	description?: React.ReactNode;
	error?: string;
	required?: boolean;
	disabled?: boolean;
	id?: string;
	/** Submits two hidden inputs: `{name}_from` and `{name}_to`, as TZ-safe `yyyy-MM-dd`. */
	name?: string;
	format?: FormatLike;
	min?: Date;
	max?: Date;
	/** Presets shown in the popover sidebar. Pass `"standard"` for Today / Last 7 days / etc. */
	presets?: ReadonlyArray<DateRangePreset> | "standard" | "none";
	clearable?: boolean;
	className?: string;
	triggerClassName?: string;
	contentClassName?: string;
	labelClassName?: string;
	descriptionClassName?: string;
	errorClassName?: string;
}

function renderRange(range: DateRange | undefined, fmt: FormatLike): string {
	if (!range?.from) return "";
	if (!range.to) return formatDate(range.from, fmt);
	if (range.from.getTime() === range.to.getTime()) return formatDate(range.from, fmt);
	return `${formatDate(range.from, fmt)} – ${formatDate(range.to, fmt)}`;
}

function DateRangePicker({
	value,
	defaultValue,
	onValueChange,
	placeholder = "Pick a date range",
	label,
	labelRight,
	description,
	error,
	required,
	disabled,
	id,
	name,
	format = DEFAULT_FORMAT,
	min,
	max,
	presets = "standard",
	clearable = true,
	className,
	triggerClassName,
	contentClassName,
	labelClassName,
	descriptionClassName,
	errorClassName,
}: DateRangePickerProps) {
	const generatedId = React.useId();
	const fieldId = id ?? generatedId;
	const descId = description ? `${fieldId}-desc` : undefined;
	const errId = error ? `${fieldId}-error` : undefined;

	const isControlled = value !== undefined;
	const [internal, setInternal] = React.useState<DateRange | undefined>(defaultValue);
	const current = isControlled ? value : internal;
	const [open, setOpen] = React.useState(false);

	const hasError = Boolean(error);
	const triggerLabel = renderRange(current, format);
	const resolvedPresets = React.useMemo<ReadonlyArray<DateRangePreset>>(() => {
		if (presets === "none") return [];
		if (presets === "standard") return standardRangePresets();
		return presets;
	}, [presets]);

	function commit(next: DateRange | undefined) {
		if (!isControlled) setInternal(next);
		onValueChange?.(next);
	}

	function handleCalendarSelect(next: { from?: Date; to?: Date } | undefined) {
		if (!next || (!next.from && !next.to)) {
			commit(undefined);
			return;
		}
		commit({ from: next.from, to: next.to });
		// auto-close when both ends are set
		if (next.from && next.to) setOpen(false);
	}

	return (
		<FieldChrome
			label={label}
			labelRight={labelRight}
			description={description}
			error={error}
			required={required}
			fieldId={fieldId}
			descId={descId}
			errId={errId}
			className={className}
			labelClassName={labelClassName}
			descriptionClassName={descriptionClassName}
			errorClassName={errorClassName}
		>
			<div className="flex items-stretch">
				<Popover open={open} onOpenChange={setOpen}>
					<PopoverTrigger
						render={
							<Button
								type="button"
								variant="outline"
								id={fieldId}
								disabled={disabled}
								aria-invalid={hasError || undefined}
								aria-describedby={[descId, errId].filter(Boolean).join(" ") || undefined}
								className={cn(
									"h-10 w-full justify-between gap-2 px-3 font-normal text-sm",
									!current?.from && "text-muted-foreground",
									hasError && "border-destructive ring-3 ring-destructive/20",
									triggerClassName,
								)}
							/>
						}
					>
						<span className="truncate">{triggerLabel || placeholder}</span>
						<span className="flex items-center gap-1">
							{clearable && current?.from && !disabled && (
								<span
									role="button"
									tabIndex={0}
									aria-label="Clear range"
									onClick={(e) => {
										e.preventDefault();
										e.stopPropagation();
										commit(undefined);
									}}
									onKeyDown={(e) => {
										if (e.key === "Enter" || e.key === " ") {
											e.preventDefault();
											e.stopPropagation();
											commit(undefined);
										}
									}}
									className="flex size-5 items-center justify-center rounded text-muted-foreground hover:bg-muted hover:text-foreground"
								>
									<XIcon className="size-3" />
								</span>
							)}
							<CalendarIcon className="size-4 shrink-0 text-muted-foreground" aria-hidden="true" />
						</span>
					</PopoverTrigger>
					<PopoverContent align="start" className={cn("w-auto p-0", contentClassName)}>
						<div className="flex">
							<PresetSidebar
								presets={resolvedPresets}
								onPick={(r) => {
									commit(r);
									setOpen(false);
								}}
							/>
							<Calendar
								mode="range"
								selected={current?.from ? { from: current.from, to: current.to } : undefined}
								defaultMonth={current?.from ?? min ?? undefined}
								onSelect={handleCalendarSelect}
								disabled={disabledMatcher(min, max)}
								numberOfMonths={2}
								autoFocus
							/>
						</div>
					</PopoverContent>
				</Popover>
			</div>

			{name && (
				<>
					<input
						type="hidden"
						name={`${name}_from`}
						value={current?.from ? toLocalISODate(current.from) : ""}
					/>
					<input type="hidden" name={`${name}_to`} value={current?.to ? toLocalISODate(current.to) : ""} />
				</>
			)}
		</FieldChrome>
	);
}

export { DatePicker, DateRangePicker };
