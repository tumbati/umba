"use client";

import { format } from "date-fns";
import { ChevronDown, ChevronLeft, ChevronRight } from "lucide-react";
import { DayPicker, type DayPickerProps, type Labels } from "react-day-picker";
import { buttonClass } from "./button";
import { cn } from "./cn";
import { focusRing } from "./styles";

const chevrons = { left: ChevronLeft, right: ChevronRight, down: ChevronDown, up: ChevronDown };

function Chevron({ orientation = "down" }: { orientation?: keyof typeof chevrons }) {
	const Icon = chevrons[orientation];
	return <Icon aria-hidden="true" className="size-4" />;
}

const nameDay: Labels["labelDayButton"] = (date, { today, selected }) =>
	[today && "Today", format(date, "EEEE d MMMM yyyy"), selected && "selected"].filter(Boolean).join(", ");

const stepClass = cn(buttonClass({ variant: "ghost", size: "sm", iconOnly: true }), "z-10");

export function Calendar({ className, classNames, labels, ...props }: DayPickerProps) {
	return (
		<DayPicker
			showOutsideDays
			weekStartsOn={1}
			className={cn("w-fit select-none", className)}
			classNames={{
				months: "relative flex flex-col gap-5 sm:flex-row",
				month: "grid content-start gap-3 max-sm:not-first-of-type:hidden",
				nav: "pointer-events-none absolute inset-x-0 top-0 flex items-center justify-between *:pointer-events-auto",
				button_previous: stepClass,
				button_next: stepClass,
				month_caption: "flex h-7 items-center justify-center text-ui font-semibold",
				caption_label: "inline-flex items-center gap-1 [&_svg]:size-3 [&_svg]:text-muted-foreground",
				dropdowns: "flex items-center gap-1",
				dropdown_root:
					"relative rounded-md px-1.5 py-0.5 hover:bg-accent has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-ring",
				dropdown: "absolute inset-0 cursor-pointer opacity-0",
				month_grid: "border-collapse",
				weekday: "size-9 text-xs font-medium text-muted-foreground",
				week: "",
				day: "p-0 py-px text-center text-ui",
				day_button: cn("size-9 rounded-lg tabular-nums transition-colors hover:bg-accent", focusRing),
				today: "[&>button]:font-semibold [&>button]:text-selected-strong",
				selected: "[&>button]:bg-selected [&>button]:text-selected-foreground [&>button]:hover:bg-selected",
				range_start: "rounded-l-lg bg-selected-muted",
				range_end: "rounded-r-lg bg-selected-muted",
				range_middle:
					"bg-selected-muted [&>button]:bg-transparent! [&>button]:text-foreground!",
				outside: "text-muted-foreground",
				disabled: "pointer-events-none opacity-35",
				hidden: "invisible",
				...classNames,
			}}
			components={{ Chevron }}
			labels={{ labelDayButton: nameDay, ...labels }}
			{...props}
		/>
	);
}
