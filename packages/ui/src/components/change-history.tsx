"use client";

import { ArrowRight } from "lucide-react";
import { type ReactNode, useState } from "react";
import { Avatar } from "./avatar";
import { Button } from "./button";
import { cn } from "./cn";
import { EmptyState } from "./empty-state";

export interface FieldChange {
	field: string;
	/** The previous value. Leave it out when the field was empty. */
	from?: ReactNode;
	/** The new value. Leave it out when the field was cleared. */
	to?: ReactNode;
}

export interface HistoryEntry {
	id: string;
	person: { name: string; src?: string };
	/** What the person did, such as "updated the car". */
	action: string;
	time: string;
	/** Displayed once above the first entry of each day, such as "Today". */
	day?: string;
	changes?: readonly FieldChange[];
}

const shownChanges = 4;

export function ChangeHistory({
	label = "Change history",
	entries,
	empty = "No changes recorded",
	className,
}: {
	label?: string;
	/** Displayed in the order given, usually with the most recent first. */
	entries: readonly HistoryEntry[];
	empty?: ReactNode;
	className?: string;
}) {
	return entries.length === 0 ? (
		<EmptyState title={empty} className={className} />
	) : (
		<ol aria-label={label} className={cn("grid min-w-0", className)}>
			{entries.map((entry, index) => (
				<li key={entry.id} className="group/entry min-w-0">
					{entry.day && entry.day !== entries[index - 1]?.day ? (
						<p className={cn("pb-3 text-ui font-medium text-muted-foreground", index > 0 && "pt-2")}>{entry.day}</p>
					) : null}
					<Entry {...entry} />
				</li>
			))}
		</ol>
	);
}

function Entry({ person, action, time, changes = [] }: HistoryEntry) {
	const [open, setOpen] = useState(false);
	const shown = open ? changes : changes.slice(0, shownChanges);
	const rest = changes.length - shownChanges;

	return (
		<div className="grid grid-cols-[1.5rem_minmax(0,1fr)] gap-x-3 text-ui">
			<div aria-hidden="true" className="flex flex-col items-center gap-1.5">
				<Avatar size="sm" {...person} />
				<span className="w-px flex-1 bg-border group-last/entry:hidden" />
			</div>
			<div className="grid min-w-0 content-start gap-2 pt-0.5 pb-6 group-last/entry:pb-0">
				<p className="flex flex-wrap justify-between gap-x-4">
					<span>
						<span className="font-medium">{person.name}</span> {action}
					</span>
					<span className="text-muted-foreground tabular-nums">{time}</span>
				</p>
				{shown.length > 0 ? (
					<dl className="divide-y rounded-lg bg-card px-3 shadow-raised">
						{shown.map((change) => (
							<div key={change.field} className="grid gap-x-4 gap-y-0.5 py-2 sm:grid-cols-[minmax(7rem,1fr)_3fr]">
								<dt className="text-muted-foreground">{change.field}</dt>
								<dd className="flex min-w-0 flex-wrap items-center gap-x-2 gap-y-0.5 break-words">
									<Value kind="previous">{change.from}</Value>
									<ArrowRight aria-hidden="true" className="size-3.5 shrink-0 text-muted-foreground" />
									<Value kind="new">{change.to}</Value>
								</dd>
							</div>
						))}
					</dl>
				) : null}
				{rest > 0 ? (
					<Button size="sm" variant="ghost" aria-expanded={open} className="-ml-2.5 justify-self-start" onClick={() => setOpen(!open)}>
						{open ? "Show fewer changes" : `Show ${rest} more ${rest === 1 ? "change" : "changes"}`}
					</Button>
				) : null}
			</div>
		</div>
	);
}

function Value({ kind, children }: { kind: "previous" | "new"; children?: ReactNode }) {
	const missing = children === undefined || children === null || children === "";
	const Tag = kind === "previous" ? "del" : "ins";

	return (
		<Tag className={cn("min-w-0 no-underline", kind === "previous" || missing ? "text-muted-foreground" : "font-medium")}>
			<span className="sr-only">{kind === "previous" ? "Previous value" : "New value"} </span>
			{missing ? "Not provided" : <span className={cn(kind === "previous" && "line-through")}>{children}</span>}
		</Tag>
	);
}
