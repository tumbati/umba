"use client";

import { Switch as SwitchPrimitive } from "@base-ui/react/switch";
import type { ReactNode } from "react";
import { ChoiceRow } from "./choice-row";
import { cn } from "./cn";
import { focusRing } from "./styles";

export function Switch({
	label,
	description,
	className,
	...props
}: Omit<SwitchPrimitive.Root.Props, "className" | "children" | "render"> & {
	label?: ReactNode;
	description?: ReactNode;
	className?: string;
}) {
	const control = (
		<SwitchPrimitive.Root
			className={cn(
				"relative inline-flex h-5 w-8.5 shrink-0 items-center rounded-full bg-border-strong p-0.5 forced-color-adjust-none",
				"transition-colors duration-200 after:absolute after:-inset-2 data-checked:bg-selected",
				"data-disabled:cursor-not-allowed data-disabled:opacity-55",
				focusRing,
				label ? undefined : className,
			)}
			{...props}
		>
			<SwitchPrimitive.Thumb className="size-4 rounded-full bg-white shadow-sm transition-transform duration-200 ease-soft data-checked:translate-x-3.5" />
		</SwitchPrimitive.Root>
	);

	return label ? (
		<ChoiceRow
			trailing
			control={control}
			label={label}
			description={description}
			disabled={props.disabled}
			className={className}
		/>
	) : (
		control
	);
}
