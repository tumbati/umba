"use client";

import { Meter as MeterPrimitive } from "@base-ui/react/meter";
import { Progress as ProgressPrimitive } from "@base-ui/react/progress";
import type { ReactNode } from "react";
import { cn } from "./cn";
import { type Tone, toneFill } from "./styles";

interface BarProps {
	label: ReactNode;
	hideLabel?: boolean;
	min?: number;
	max?: number;
	format?: Intl.NumberFormatOptions;
	tone?: Tone;
	className?: string;
}

const trackClass = "col-span-2 h-1.5 overflow-hidden rounded-full bg-muted forced-color-adjust-none forced-colors:bg-border-strong";
const labelClass = (hidden: boolean) => (hidden ? "sr-only" : "text-ui font-medium");
const valueClass = (hidden: boolean) =>
	hidden ? "sr-only" : "text-right text-ui text-muted-foreground tabular-nums";

/** How far a task has run. A null value means the end is not known. */
export function Progress({
	label,
	hideLabel = false,
	tone = "brand",
	className,
	...props
}: BarProps & { value: number | null }) {
	return (
		<ProgressPrimitive.Root className={cn("grid grid-cols-2 gap-x-4 gap-y-2", className)} {...props}>
			<ProgressPrimitive.Label className={labelClass(hideLabel)}>{label}</ProgressPrimitive.Label>
			<ProgressPrimitive.Value className={valueClass(hideLabel)} />
			<ProgressPrimitive.Track className={trackClass}>
				<ProgressPrimitive.Indicator
					className={cn(
						"rounded-full transition-[width] duration-500 ease-soft data-indeterminate:h-full data-indeterminate:w-2/5 data-indeterminate:animate-shimmer",
						toneFill[tone],
					)}
				/>
			</ProgressPrimitive.Track>
		</ProgressPrimitive.Root>
	);
}

/** A measured amount within a known range, such as storage used. */
export function Meter({
	label,
	hideLabel = false,
	tone = "brand",
	className,
	...props
}: BarProps & { value: number }) {
	return (
		<MeterPrimitive.Root className={cn("grid grid-cols-2 gap-x-4 gap-y-2", className)} {...props}>
			<MeterPrimitive.Label className={labelClass(hideLabel)}>{label}</MeterPrimitive.Label>
			<MeterPrimitive.Value className={valueClass(hideLabel)} />
			<MeterPrimitive.Track className={trackClass}>
				<MeterPrimitive.Indicator
					className={cn("rounded-full transition-[width] duration-500 ease-soft", toneFill[tone])}
				/>
			</MeterPrimitive.Track>
		</MeterPrimitive.Root>
	);
}
