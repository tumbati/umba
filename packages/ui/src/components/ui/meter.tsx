"use client";

import { Meter as MeterPrimitive } from "@base-ui/react/meter";

import { cn } from "../../lib/utils";

function Meter({ className, ...props }: MeterPrimitive.Root.Props) {
	return <MeterPrimitive.Root data-slot="meter" className={cn("flex flex-col gap-2", className)} {...props} />;
}

function MeterTrack({ className, ...props }: MeterPrimitive.Track.Props) {
	return (
		<MeterPrimitive.Track
			data-slot="meter-track"
			className={cn("bg-muted relative h-1.5 w-full overflow-hidden rounded-full", className)}
			{...props}
		/>
	);
}

function MeterIndicator({ className, ...props }: MeterPrimitive.Indicator.Props) {
	return (
		<MeterPrimitive.Indicator
			data-slot="meter-indicator"
			className={cn("bg-primary h-full rounded-full transition-all duration-300 ease-out", className)}
			{...props}
		/>
	);
}

function MeterLabel({ className, ...props }: MeterPrimitive.Label.Props) {
	return (
		<MeterPrimitive.Label
			data-slot="meter-label"
			className={cn("text-sm font-medium text-foreground", className)}
			{...props}
		/>
	);
}

function MeterValue({ className, ...props }: MeterPrimitive.Value.Props) {
	return (
		<MeterPrimitive.Value data-slot="meter-value" className={cn("text-sm text-muted-foreground", className)} {...props} />
	);
}

export { Meter, MeterIndicator, MeterLabel, MeterTrack, MeterValue };
