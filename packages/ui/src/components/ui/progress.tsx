"use client";

import { Progress as ProgressPrimitive } from "@base-ui/react/progress";

import { cn } from "../../lib/utils";

function Progress({ className, ...props }: ProgressPrimitive.Root.Props) {
	return <ProgressPrimitive.Root data-slot="progress" className={cn("flex flex-col gap-2", className)} {...props} />;
}

function ProgressTrack({ className, ...props }: ProgressPrimitive.Track.Props) {
	return (
		<ProgressPrimitive.Track
			data-slot="progress-track"
			className={cn("bg-muted relative h-1.5 w-full overflow-hidden rounded-full", className)}
			{...props}
		/>
	);
}

function ProgressIndicator({ className, ...props }: ProgressPrimitive.Indicator.Props) {
	return (
		<ProgressPrimitive.Indicator
			data-slot="progress-indicator"
			className={cn("bg-primary h-full flex-1 rounded-full transition-all duration-300 ease-out", className)}
			{...props}
		/>
	);
}

function ProgressLabel({ className, ...props }: ProgressPrimitive.Label.Props) {
	return (
		<ProgressPrimitive.Label
			data-slot="progress-label"
			className={cn("text-sm font-medium text-foreground", className)}
			{...props}
		/>
	);
}

function ProgressValue({ className, ...props }: ProgressPrimitive.Value.Props) {
	return (
		<ProgressPrimitive.Value
			data-slot="progress-value"
			className={cn("text-sm text-muted-foreground", className)}
			{...props}
		/>
	);
}

export { Progress, ProgressIndicator, ProgressLabel, ProgressTrack, ProgressValue };
