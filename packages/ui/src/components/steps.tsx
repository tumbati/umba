"use client";

import { Check, X } from "lucide-react";
import { cn } from "./cn";
import { focusRing } from "./styles";

export interface Step {
	label: string;
	description?: string;
	problem?: boolean;
}

export function Steps({
	label,
	steps,
	current,
	onSelect,
	className,
}: {
	label: string;
	steps: readonly Step[];
	/** The index of the step in progress. Earlier steps are shown as complete. */
	current: number;
	/** Makes the steps selectable. They only show progress when this is omitted. */
	onSelect?: (index: number) => void;
	className?: string;
}) {
	return (
		<ol aria-label={label} className={cn("grid gap-3 sm:auto-cols-fr sm:grid-flow-col", className)}>
			{steps.map((step, index) => {
				const done = index < current && !step.problem;
				const active = index === current;
				const Tag = onSelect ? "button" : "div";

				return (
					<li key={step.label} aria-current={active ? "step" : undefined}>
						<Tag
							{...(onSelect ? { type: "button" as const, onClick: () => onSelect(index) } : {})}
							className={cn(
								"flex w-full items-start gap-2.5 border-t-2 pt-3 text-left transition-colors",
								step.problem ? "border-destructive" : done || active ? "border-selected" : "border-border",
								onSelect && cn("rounded-b-md", focusRing, !active && "hover:border-border-strong"),
							)}
						>
							<span
								aria-hidden="true"
								className={cn(
									"flex size-5 shrink-0 items-center justify-center rounded-full text-xs font-medium tabular-nums",
									step.problem
										? "bg-destructive-muted text-destructive"
										: done
											? "bg-selected text-selected-foreground"
											: active
												? "bg-selected-muted text-selected-strong"
												: "bg-muted text-muted-foreground",
								)}
							>
								{step.problem ? (
									<X strokeWidth={3} className="size-3" />
								) : done ? (
									<Check strokeWidth={3} className="size-3" />
								) : (
									index + 1
								)}
							</span>
							<span className="grid min-w-0 gap-0.5 text-ui">
								<span className={cn("font-medium", !active && !done && "text-muted-foreground")}>
									{step.label}
									{done || step.problem ? (
										<span className="sr-only">{done ? " (done)" : " (needs attention)"}</span>
									) : null}
								</span>
								{step.description ? <span className="text-muted-foreground">{step.description}</span> : null}
							</span>
						</Tag>
					</li>
				);
			})}
		</ol>
	);
}
