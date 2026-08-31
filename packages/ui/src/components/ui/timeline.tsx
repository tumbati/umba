import type * as React from "react";

import { cn } from "../../lib/utils";

function Timeline({ className, ...props }: React.ComponentProps<"div">) {
	return <div data-slot="timeline" className={cn("flex flex-col", className)} {...props} />;
}

function TimelineItem({ className, ...props }: React.ComponentProps<"div">) {
	return (
		<div
			data-slot="timeline-item"
			className={cn(
				"relative flex gap-3 pb-6 last:pb-0 [&:last-child>[data-slot=timeline-connector]]:hidden",
				className,
			)}
			{...props}
		/>
	);
}

function TimelineMarker({ className, ...props }: React.ComponentProps<"div">) {
	return (
		<div data-slot="timeline-marker" className={cn("relative flex shrink-0 flex-col items-center", className)}>
			<div className="z-10 size-2.5 shrink-0 rounded-full border-2 border-primary bg-background" {...props} />
			<div data-slot="timeline-connector" className="mt-1 w-px flex-1 bg-border" />
		</div>
	);
}

function TimelineContent({ className, ...props }: React.ComponentProps<"div">) {
	return <div data-slot="timeline-content" className={cn("flex-1 pb-1", className)} {...props} />;
}

function TimelineTitle({ className, ...props }: React.ComponentProps<"p">) {
	return <p data-slot="timeline-title" className={cn("text-sm font-medium", className)} {...props} />;
}

function TimelineDescription({ className, ...props }: React.ComponentProps<"p">) {
	return (
		<p data-slot="timeline-description" className={cn("mt-0.5 text-sm text-muted-foreground", className)} {...props} />
	);
}

function TimelineTime({ className, ...props }: React.ComponentProps<"time">) {
	return (
		<time data-slot="timeline-time" className={cn("mt-0.5 text-xs text-muted-foreground", className)} {...props} />
	);
}

export { Timeline, TimelineContent, TimelineDescription, TimelineItem, TimelineMarker, TimelineTime, TimelineTitle };
