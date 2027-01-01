"use client";

import {
	addMonths,
	addWeeks,
	eachDayOfInterval,
	endOfMonth,
	endOfWeek,
	format,
	isSameDay,
	isSameMonth,
	parseISO,
	startOfDay,
	startOfMonth,
	startOfWeek,
} from "date-fns";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cloneElement, type ReactElement, type ReactNode, useEffect, useState } from "react";
import { Button, IconButton } from "./button";
import { cn } from "./cn";
import { toIsoDate } from "./date-picker";
import { Popover } from "./popover";
import { SegmentedControl } from "./segmented-control";
import { focusRing, type Tone, toneFill, toneSoft, trayClass, trayPanelClass } from "./styles";

export type SchedulerView = "week" | "month";

export interface ScheduledEvent {
	id: string;
	title: string;
	/** A date such as 2026-01-31, or a date and time such as 2026-01-31T14:30. */
	start: string;
	/** Required only for events that last several days. */
	end?: string;
	/** Displayed in the week view and on narrow screens. */
	detail?: ReactNode;
	tone?: Tone;
	/** The link this event follows, such as a router link. */
	render?: ReactElement<Record<string, unknown>>;
}

const week = { weekStartsOn: 1 } as const;
const shownPerDay = 3;

function daysOf(view: SchedulerView, date: Date): Date[] {
	const [first, last] = view === "week" ? [date, date] : [startOfMonth(date), endOfMonth(date)];
	return eachDayOfInterval({ start: startOfWeek(first, week), end: endOfWeek(last, week) });
}

function titleOf(view: SchedulerView, date: Date): string {
	if (view === "month") {
		return format(date, "MMMM yyyy");
	}

	const first = startOfWeek(date, week);
	const last = endOfWeek(date, week);
	return `${format(first, isSameMonth(first, last) ? "d" : "d MMM")} to ${format(last, "d MMM yyyy")}`;
}

function eventsOn(day: Date, events: readonly ScheduledEvent[]): ScheduledEvent[] {
	return events
		.filter(({ start, end = start }) => startOfDay(parseISO(start)) <= day && parseISO(end) >= day)
		.sort((a, b) => a.start.localeCompare(b.start));
}

const timeOf = (moment: string) => (moment.includes("T") ? format(parseISO(moment), "HH:mm") : null);

/** Narrow screens list only the days that have events. */
export function Scheduler({
	label,
	events,
	view,
	defaultView = "month",
	onViewChange,
	date,
	defaultDate,
	onDateChange,
	onEventSelect,
	actions,
	className,
}: {
	/** The accessible name, such as "Arrivals". */
	label: string;
	events: readonly ScheduledEvent[];
	view?: SchedulerView;
	defaultView?: SchedulerView;
	onViewChange?: (view: SchedulerView) => void;
	/** Any date in the displayed week or month, such as 2026-01-31. */
	date?: string;
	/** The current date is used when omitted. */
	defaultDate?: string;
	onDateChange?: (date: string) => void;
	onEventSelect?: (event: ScheduledEvent) => void;
	/** Buttons displayed at the end of the toolbar. */
	actions?: ReactNode;
	className?: string;
}) {
	const [ownView, setOwnView] = useState(defaultView);
	const [ownDate, setOwnDate] = useState(() => defaultDate ?? toIsoDate(new Date()));
	const [today, setToday] = useState<Date | null>(null);
	const shownView = view ?? ownView;
	const shownDate = parseISO(date ?? ownDate);
	const days = daysOf(shownView, shownDate);
	const inView = (day: Date) => shownView === "week" || isSameMonth(day, shownDate);
	const quiet = days.every((day) => !inView(day) || eventsOn(day, events).length === 0);

	useEffect(() => setToday(startOfDay(new Date())), []);

	function goTo(next: Date) {
		setOwnDate(toIsoDate(next));
		onDateChange?.(toIsoDate(next));
	}

	const step = (by: number) => goTo(shownView === "week" ? addWeeks(shownDate, by) : addMonths(shownDate, by));

	return (
		<section aria-label={label} className={cn(trayClass, "w-full min-w-0 rounded-xl", className)}>
			<div className="flex flex-wrap items-center gap-x-4 gap-y-2 py-2.5 pr-2.5 pl-4">
				<h3 aria-live="polite" className="mr-auto text-sm font-semibold tracking-tight">
					{titleOf(shownView, shownDate)}
				</h3>
				<div className="flex items-center gap-1">
					<IconButton size="sm" label={`Previous ${shownView}`} onClick={() => step(-1)}>
						<ChevronLeft aria-hidden="true" />
					</IconButton>
					<Button size="sm" onClick={() => goTo(new Date())}>
						Today
					</Button>
					<IconButton size="sm" label={`Next ${shownView}`} onClick={() => step(1)}>
						<ChevronRight aria-hidden="true" />
					</IconButton>
				</div>
				<SegmentedControl
					size="sm"
					label="View"
					value={shownView}
					onValueChange={(next) => {
						setOwnView(next);
						onViewChange?.(next);
					}}
					options={[
						{ value: "week", label: "Week" },
						{ value: "month", label: "Month" },
					]}
				/>
				{actions}
			</div>
			<div className={cn(trayPanelClass, "overflow-hidden")}>
				<div aria-hidden="true" className="grid grid-cols-7 border-b text-xs font-medium text-muted-foreground max-md:hidden">
					{days.slice(0, 7).map((day) => (
						<span key={day.getTime()} className="px-2.5 py-2">
							{format(day, "EEE")}
						</span>
					))}
				</div>
				<ol className="grid gap-px bg-border md:grid-cols-7">
					{days.map((day) => (
						<Day
							key={day.getTime()}
							day={day}
							compact={shownView === "month"}
							outside={!inView(day)}
							today={today !== null && isSameDay(day, today)}
							events={eventsOn(day, events)}
							onEventSelect={onEventSelect}
						/>
					))}
				</ol>
				{quiet ? <p className="p-6 text-center text-ui text-muted-foreground md:hidden">No events in this period.</p> : null}
			</div>
		</section>
	);
}

function Day({
	day,
	compact,
	outside,
	today,
	events,
	onEventSelect,
}: {
	day: Date;
	compact: boolean;
	outside: boolean;
	today: boolean;
	events: ScheduledEvent[];
	onEventSelect?: (event: ScheduledEvent) => void;
}) {
	const limit = compact && events.length > shownPerDay ? shownPerDay - 1 : events.length;
	const chips = (list: ScheduledEvent[], brief: boolean) =>
		list.map((event) => <Chip key={event.id} event={event} brief={brief} onSelect={onEventSelect} />);

	return (
		<li
			className={cn(
				"flex min-w-0 flex-col gap-1.5 bg-card p-2 max-md:p-3",
				compact ? "md:min-h-28" : "md:min-h-72",
				outside && "bg-surface",
				(outside || events.length === 0) && "max-md:hidden",
			)}
		>
			<p className="text-xs tabular-nums">
				<span
					aria-current={today ? "date" : undefined}
					className={cn(
						"inline-flex h-6 min-w-6 items-center justify-center rounded-full max-md:hidden",
						today ? "bg-selected px-1 font-semibold text-selected-foreground" : outside && "text-muted-foreground",
					)}
				>
					<span aria-hidden="true">{format(day, "d")}</span>
					<span className="sr-only">{format(day, "EEEE d MMMM")}</span>
				</span>
				<span className={cn("font-medium md:hidden", today && "text-selected-strong")}>{format(day, "EEEE d MMMM")}</span>
			</p>
			<div className="grid gap-1.5 md:hidden">{chips(events, false)}</div>
			<div className="grid min-w-0 gap-1 max-md:hidden">
				{chips(events.slice(0, limit), compact)}
				{events.length > limit ? (
					<Popover
						title={format(day, "EEEE d MMMM")}
						className="w-64"
						trigger={
							<Button size="sm" variant="ghost" className="h-6 justify-start px-1.5 text-xs">
								{events.length - limit} more
							</Button>
						}
					>
						<div className="grid gap-1.5">{chips(events, false)}</div>
					</Popover>
				) : null}
			</div>
		</li>
	);
}

function Chip({
	event,
	brief,
	onSelect,
}: {
	event: ScheduledEvent;
	brief: boolean;
	onSelect?: (event: ScheduledEvent) => void;
}) {
	const { title, start, detail, tone = "neutral", render } = event;
	const time = timeOf(start);
	const frame = render ?? (onSelect ? <button type="button" /> : <div />);

	return cloneElement(
		frame as ReactElement<Record<string, unknown>>,
		{
			title: brief ? [time, title].filter(Boolean).join(" ") : undefined,
			onClick: onSelect ? () => onSelect(event) : undefined,
			className: cn(
				"flex w-full min-w-0 gap-1.5 text-left text-xs",
				brief ? "items-center rounded-md px-1.5 py-1" : "rounded-lg px-2.5 py-2",
				toneSoft[tone],
				(render || onSelect) && "transition-shadow hover:shadow-raised",
				focusRing,
			),
		},
		brief ? <span aria-hidden="true" className={cn("size-1.5 shrink-0 rounded-full", toneFill[tone])} /> : null,
		<span className={cn("min-w-0", brief ? "flex flex-1 gap-1.5" : "grid gap-0.5")}>
			{time ? <span className={cn("tabular-nums", brief && "sr-only")}>{time}</span> : null}
			<span className={cn("font-medium text-foreground", brief ? "truncate" : "text-pretty")}>{title}</span>
			{detail && !brief ? <span className="text-surface-foreground">{detail}</span> : null}
		</span>,
	);
}
