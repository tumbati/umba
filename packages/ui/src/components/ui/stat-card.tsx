import { cva, type VariantProps } from "class-variance-authority";
import type { LucideIcon } from "lucide-react";
import type * as React from "react";

import { cn } from "../../lib/utils";
import { Card, CardContent } from "./card";
import { Skeleton } from "./skeleton";

const statTone = cva("", {
	variants: {
		tone: {
			default: "",
			primary: "",
			critical: "",
			warning: "",
			success: "",
		},
	},
	defaultVariants: { tone: "default" },
});

const iconTone: Record<NonNullable<StatCardProps["tone"]>, string> = {
	default: "bg-muted text-muted-foreground",
	primary: "bg-primary/10 text-primary",
	critical: "bg-destructive/10 text-destructive",
	warning: "bg-warning/10 text-warning",
	success: "bg-success/10 text-success",
};

const valueTone: Record<NonNullable<StatCardProps["tone"]>, string> = {
	default: "",
	primary: "",
	critical: "text-destructive",
	warning: "text-warning",
	success: "text-success",
};

export interface StatCardProps extends Omit<React.ComponentProps<"div">, "children">, VariantProps<typeof statTone> {
	label: string;
	/** Undefined renders the loading skeleton, so a screen never branches on pending itself. */
	value?: React.ReactNode;
	note?: React.ReactNode;
	icon?: LucideIcon;
}

/**
 * The counter tile the module dashboards open with: a label, one number, an optional note, and an
 * optional icon. `tone` is semantic, not decorative - `critical` is for figures a clinician must
 * act on, never for emphasis.
 */
function StatCard({ label, value, note, icon: Icon, tone = "default", className, ...props }: StatCardProps) {
	const key = tone ?? "default";
	return (
		<Card size="sm" className={cn("justify-center", className)} {...props}>
			<CardContent className="flex items-center gap-3">
				{Icon && (
					<div className={cn("flex size-10 shrink-0 items-center justify-center rounded-md", iconTone[key])}>
						<Icon className="size-5" />
					</div>
				)}
				<div className="min-w-0 flex-1">
					<p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">{label}</p>
					{value === undefined ? (
						<Skeleton className="mt-1 h-7 w-16" />
					) : (
						<p className={cn("truncate text-2xl font-semibold tabular-nums", valueTone[key])}>{value}</p>
					)}
					{note !== undefined && <p className="truncate text-xs text-muted-foreground">{note}</p>}
				</div>
			</CardContent>
		</Card>
	);
}

/** The responsive row the dashboards lay their tiles out in. */
function StatGrid({ className, ...props }: React.ComponentProps<"div">) {
	return <div className={cn("grid gap-4 sm:grid-cols-2 xl:grid-cols-4", className)} {...props} />;
}

export { StatCard, StatGrid };
