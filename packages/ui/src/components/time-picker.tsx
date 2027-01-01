"use client";

import { Autocomplete } from "@base-ui/react/autocomplete";
import { Field as FieldPrimitive } from "@base-ui/react/field";
import { Clock as ClockIcon } from "lucide-react";
import { useEffect, useId, useState } from "react";
import { cn } from "./cn";
import { DatePicker } from "./date-picker";
import { fieldFrame, fieldHeight, focusRing, listSurface, optionClass } from "./styles";

export type Clock = "12" | "24";

const typedTime = /^(\d{1,2})(?:[:.\s]?(\d{2}))?\s*(am|pm|a|p)?$/i;
const twoDigits = (part: number) => String(part).padStart(2, "0");

/** Accepts formats such as 14:30, 1430, 9 and 2.30 pm, and returns 24-hour time. */
export function readTime(text: string): string | undefined {
	const [, hourText, minuteText = "0", half] = text.trim().match(typedTime) ?? [];
	const typedHour = Number(hourText);
	const minute = Number(minuteText);

	if (hourText === undefined || minute > 59 || typedHour > (half ? 12 : 23) || (half && typedHour === 0)) {
		return undefined;
	}

	const hour = half ? (typedHour % 12) + (half.toLowerCase().startsWith("p") ? 12 : 0) : typedHour;
	return `${twoDigits(hour)}:${twoDigits(minute)}`;
}

function showTime(text: string, clock: Clock): string {
	const time = readTime(text);

	if (!time || clock === "24") {
		return time ?? text;
	}

	const hour = Number(time.slice(0, 2));
	return `${hour % 12 || 12}:${time.slice(3)} ${hour < 12 ? "am" : "pm"}`;
}

const minutesOf = (time: string) => Number(time.slice(0, 2)) * 60 + Number(time.slice(3));

function timesBetween(min: string, max: string, step: number): string[] {
	const first = minutesOf(readTime(min) ?? "00:00");
	const last = minutesOf(readTime(max) ?? "23:59");
	const count = Math.max(0, Math.floor((last - first) / Math.max(1, step)) + 1);

	return Array.from({ length: count }, (_, index) => {
		const minutes = first + index * Math.max(1, step);
		return `${twoDigits(Math.floor(minutes / 60))}:${twoDigits(minutes % 60)}`;
	});
}

interface TimeOptions {
	/** The first time listed, such as 08:00. */
	min?: string;
	/** The last time listed, such as 17:30. */
	max?: string;
	/** Minutes between the listed times. Other times can still be entered. */
	step?: number;
	clock?: Clock;
}

interface SharedProps {
	value?: string;
	defaultValue?: string;
	onValueChange?: (value: string) => void;
	name?: string;
	required?: boolean;
	disabled?: boolean;
	className?: string;
	"aria-label"?: string;
}

/** Values use the format 14:30. Invalid text is passed on so that form validation can reject it. */
export function TimePicker({
	value,
	defaultValue = "",
	onValueChange,
	name,
	required,
	disabled,
	placeholder = "Enter or select a time",
	min = "00:00",
	max = "23:59",
	step = 30,
	clock = "24",
	className,
	"aria-label": ariaLabel,
}: SharedProps & TimeOptions & { placeholder?: string }) {
	const triggerId = useId();
	const [text, setText] = useState(() => showTime(value ?? defaultValue, clock));
	const current = readTime(text) ?? text.trim();

	useEffect(() => {
		if (value !== undefined && value !== current) {
			setText(showTime(value, clock));
		}
	}, [value]);

	function change(next: string) {
		setText(next);
		onValueChange?.(readTime(next) ?? next.trim());
	}

	return (
		<div className={cn("w-full", className)}>
			<Autocomplete.Root
				mode="none"
				items={timesBetween(min, max, step).map((time) => showTime(time, clock))}
				value={text}
				onValueChange={change}
				disabled={disabled}
				required={required}
			>
				<Autocomplete.InputGroup className={cn(fieldFrame, fieldHeight, "flex items-center gap-2 pr-1.5 pl-3")}>
					<Autocomplete.Input
						aria-label={ariaLabel}
						autoComplete="off"
						placeholder={placeholder}
						onBlur={() => setText(showTime(text, clock))}
						className="h-full min-w-0 flex-1 bg-transparent tabular-nums outline-none placeholder:text-muted-foreground"
					/>
					<Autocomplete.Trigger
						id={triggerId}
						aria-label="Open the list of times"
						aria-labelledby={undefined}
						className={cn(
							"flex size-7 shrink-0 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-accent hover:text-foreground pointer-coarse:size-9",
							focusRing,
						)}
					>
						<ClockIcon aria-hidden="true" className="size-4" />
					</Autocomplete.Trigger>
				</Autocomplete.InputGroup>
				<Autocomplete.Portal>
					<Autocomplete.Positioner sideOffset={6} collisionPadding={8} className="z-50 outline-none">
						<Autocomplete.Popup className={cn(listSurface, "max-h-[min(var(--available-height),16rem)]")}>
							<Autocomplete.List aria-label="Times">
								{(time: string) => (
									<Autocomplete.Item
										key={time}
										value={time}
										className={cn(optionClass, "tabular-nums", readTime(time) === current && "font-medium text-selected-strong")}
									>
										{time}
									</Autocomplete.Item>
								)}
							</Autocomplete.List>
						</Autocomplete.Popup>
					</Autocomplete.Positioner>
				</Autocomplete.Portal>
			</Autocomplete.Root>
			{name ? <input type="hidden" name={name} value={current} /> : null}
		</div>
	);
}

/** Values use the format 2026-01-31T14:30 and stay empty until both parts are entered. */
export function DateTimePicker({
	value,
	defaultValue = "",
	onValueChange,
	name,
	required,
	disabled,
	minDate,
	maxDate,
	className,
	"aria-label": ariaLabel,
	...times
}: SharedProps &
	TimeOptions & {
		/** The earliest date, such as 2026-01-31. */
		minDate?: string;
		/** The latest date, such as 2026-01-31. */
		maxDate?: string;
	}) {
	const [[date, time], setParts] = useState(() => partsOf(value ?? defaultValue));
	const current = joined(date, time);

	useEffect(() => {
		if (value !== undefined && value !== current) {
			setParts(partsOf(value));
		}
	}, [value]);

	function change(nextDate: string, nextTime: string) {
		setParts([nextDate, nextTime]);
		onValueChange?.(joined(nextDate, nextTime));
	}

	return (
		<div role="group" aria-label={ariaLabel} className={cn("grid w-full grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] gap-2", className)}>
			<DatePicker
				aria-label={ariaLabel ? `${ariaLabel}, date` : undefined}
				placeholder="Date"
				value={date}
				min={minDate}
				max={maxDate}
				required={required}
				disabled={disabled}
				onValueChange={(next) => change(next, time)}
			/>
			<FieldPrimitive.Root>
				<TimePicker
					aria-label={ariaLabel ? `${ariaLabel}, time` : "Time"}
					placeholder="Time"
					value={time}
					required={required}
					disabled={disabled}
					onValueChange={(next) => change(date, next)}
					{...times}
				/>
			</FieldPrimitive.Root>
			{name ? <input type="hidden" name={name} value={current} /> : null}
		</div>
	);
}

function partsOf(value: string): [date: string, time: string] {
	const [date = "", time = ""] = value.split("T");
	return [date, time.slice(0, 5)];
}

const joined = (date: string, time: string) => (date && time ? `${date}T${time}` : "");
