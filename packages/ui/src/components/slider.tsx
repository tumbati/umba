"use client";

import { Slider as SliderPrimitive } from "@base-ui/react/slider";
import { cn } from "./cn";

export function Slider<Value extends number | readonly number[]>({
	showValue = false,
	format,
	className,
	"aria-label": ariaLabel,
	...props
}: Omit<SliderPrimitive.Root.Props<Value>, "className" | "render" | "children"> & {
	showValue?: boolean;
	className?: string;
}) {
	const initial = props.value ?? props.defaultValue;
	const thumbs = Array.isArray(initial) ? initial.length : 1;

	return (
		<SliderPrimitive.Root
			thumbAlignment="edge"
			format={format}
			className={cn("flex w-full items-center gap-4 data-disabled:opacity-55", className)}
			{...props}
		>
			<SliderPrimitive.Control className="flex flex-1 touch-none items-center py-2.5 select-none">
				<SliderPrimitive.Track className="h-1.5 w-full rounded-full bg-muted forced-color-adjust-none forced-colors:bg-border-strong">
					<SliderPrimitive.Indicator className="rounded-full bg-selected" />
					{Array.from({ length: thumbs }, (_, index) => (
						<SliderPrimitive.Thumb
							key={index}
							index={index}
							aria-label={ariaLabel}
							className="size-4.5 rounded-full bg-white shadow-floating has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-ring pointer-coarse:size-6"
						/>
					))}
				</SliderPrimitive.Track>
			</SliderPrimitive.Control>
			{showValue ? (
				<SliderPrimitive.Value className="min-w-10 text-right text-ui text-muted-foreground tabular-nums" />
			) : null}
		</SliderPrimitive.Root>
	);
}
