"use client";

import { format, isValid, parse } from "date-fns";
import { CalendarDays } from "lucide-react";
import { useEffect, useState } from "react";
import { Button, IconButton } from "./button";
import { Calendar } from "./calendar";
import { cn } from "./cn";
import { Input } from "./input";
import { Popover } from "./popover";

const isoFormat = "yyyy-MM-dd";
const typedFormats = [isoFormat, "d MMM yyyy", "d MMMM yyyy", "d/M/yyyy", "d-M-yyyy", "d.M.yyyy"];

export function toIsoDate(date: Date): string {
	return format(date, isoFormat);
}

export function readDate(text: string, displayFormat = "d MMM yyyy"): Date | undefined {
	return [isoFormat, displayFormat, ...typedFormats]
		.map((pattern) => parse(text.trim(), pattern, new Date(0)))
		.find((date) => isValid(date) && date.getFullYear() >= 1000);
}

interface SharedProps {
	/** The earliest date, such as 2026-01-31. */
	min?: string;
	/** The latest date, such as 2026-01-31. */
	max?: string;
	displayFormat?: string;
	disabled?: boolean;
	className?: string;
	"aria-label"?: string;
}

function boundsOf({ min, max }: Pick<SharedProps, "min" | "max">) {
	const earliest = min ? readDate(min) : undefined;
	const latest = max ? readDate(max) : undefined;

	return {
		startMonth: earliest ?? new Date(1900, 0),
		endMonth: latest ?? new Date(new Date().getFullYear() + 20, 11),
		disabled: [...(earliest ? [{ before: earliest }] : []), ...(latest ? [{ after: latest }] : [])],
	};
}

/** Values use the format 2026-01-31. Invalid text is passed on so that form validation can reject it. */
export function DatePicker({
	value,
	defaultValue = "",
	onValueChange,
	name,
	required,
	placeholder = "Enter or select a date",
	min,
	max,
	displayFormat = "d MMM yyyy",
	disabled,
	className,
	"aria-label": ariaLabel,
}: SharedProps & {
	value?: string;
	defaultValue?: string;
	onValueChange?: (value: string) => void;
	name?: string;
	required?: boolean;
	placeholder?: string;
}) {
	const show = (text: string) => {
		const date = readDate(text, displayFormat);
		return date ? format(date, displayFormat) : text;
	};
	const [text, setText] = useState(() => show(value ?? defaultValue));
	const [open, setOpen] = useState(false);
	const selected = readDate(text, displayFormat);
	const current = selected ? toIsoDate(selected) : text.trim();

	useEffect(() => {
		if (value !== undefined && value !== current) {
			setText(show(value));
		}
	}, [value]);

	function change(next: string) {
		const date = readDate(next, displayFormat);
		setText(next);
		onValueChange?.(date ? toIsoDate(date) : next.trim());
	}

	return (
		<div className={cn("w-full", className)}>
			<Input
				aria-label={ariaLabel}
				autoComplete="off"
				disabled={disabled}
				required={required}
				placeholder={placeholder}
				value={text}
				onValueChange={change}
				onBlur={() => setText(show(text))}
				suffix={
					<Popover
						open={open}
						onOpenChange={setOpen}
						align="end"
						sideOffset={10}
						label="Calendar"
						className="p-3"
						trigger={
							<IconButton size="sm" label="Open the calendar" disabled={disabled} className="-mr-1.5">
								<CalendarDays aria-hidden="true" />
							</IconButton>
						}
					>
						<Calendar
							mode="single"
							autoFocus
							captionLayout="dropdown"
							selected={selected}
							defaultMonth={selected ?? (min ? readDate(min) : undefined)}
							onSelect={(date) => {
								change(date ? format(date, displayFormat) : "");
								setOpen(false);
							}}
							{...boundsOf({ min, max })}
						/>
					</Popover>
				}
			/>
			{name ? <input type="hidden" name={name} value={current} /> : null}
		</div>
	);
}

export interface DateRange {
	from: string;
	to: string;
}

export function DateRangePicker({
	value,
	onValueChange,
	presets = [],
	placeholder = "Select a date range",
	min,
	max,
	displayFormat = "d MMM yyyy",
	disabled,
	className,
	"aria-label": ariaLabel,
}: SharedProps & {
	value: DateRange | null;
	onValueChange: (value: DateRange | null) => void;
	presets?: { label: string; range: DateRange }[];
	placeholder?: string;
}) {
	const [open, setOpen] = useState(false);
	const [draft, setDraft] = useState<{ from?: Date; to?: Date } | undefined>();
	const show = (day: string) => {
		const date = readDate(day);
		return date ? format(date, displayFormat) : day;
	};
	const shownRange = value ? `${show(value.from)} to ${show(value.to)}` : placeholder;

	function commit(range: DateRange | null) {
		onValueChange(range);
		setOpen(false);
	}

	return (
		<Popover
			open={open}
			onOpenChange={(next) => {
				setDraft(value ? { from: readDate(value.from), to: readDate(value.to) } : undefined);
				setOpen(next);
			}}
			label={ariaLabel ?? "Date range"}
			className="p-0"
			trigger={
				<Button
					aria-label={ariaLabel && `${ariaLabel}, ${shownRange}`}
					disabled={disabled}
					className={cn("justify-start font-normal", !value && "text-muted-foreground", className)}
				>
					<CalendarDays aria-hidden="true" className="text-muted-foreground" />
					{shownRange}
				</Button>
			}
		>
			<div className="flex max-sm:flex-col">
				{presets.length > 0 ? (
					<div className="flex gap-0.5 overflow-x-auto p-2 max-sm:border-b sm:w-36 sm:flex-col sm:border-r">
						{presets.map((preset) => (
							<Button
								key={preset.label}
								size="sm"
								variant="ghost"
								className="justify-start"
								onClick={() => commit(preset.range)}
							>
								{preset.label}
							</Button>
						))}
					</div>
				) : null}
				<div className="grid gap-3 p-3">
					<Calendar
						showOutsideDays={false}
						mode="range"
						numberOfMonths={2}
						selected={draft?.from ? { from: draft.from, to: draft.to } : undefined}
						defaultMonth={draft?.from}
						onSelect={setDraft}
						{...boundsOf({ min, max })}
					/>
					<div className="flex justify-end gap-2">
						<Button size="sm" variant="ghost" onClick={() => commit(null)}>
							Clear
						</Button>
						<Button
							size="sm"
							variant="primary"
							disabled={!draft?.from || !draft.to}
							onClick={() =>
								draft?.from && draft.to && commit({ from: toIsoDate(draft.from), to: toIsoDate(draft.to) })
							}
						>
							Apply
						</Button>
					</div>
				</div>
			</div>
		</Popover>
	);
}
