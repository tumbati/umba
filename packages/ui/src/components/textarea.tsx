"use client";

import { Field } from "@base-ui/react/field";
import type { ComponentProps } from "react";
import { cn } from "./cn";
import { fieldFrame } from "./styles";

export function Textarea({
	className,
	rows = 3,
	value,
	defaultValue,
	onValueChange,
	...rest
}: Omit<ComponentProps<"textarea">, "value" | "defaultValue"> & {
	value?: string;
	defaultValue?: string;
	onValueChange?: (value: string) => void;
}) {
	return (
		<Field.Control
			value={value}
			defaultValue={defaultValue}
			onValueChange={onValueChange}
			render={
				<textarea
					rows={rows}
					className={cn(fieldFrame, "field-sizing-content max-h-80 min-h-20 resize-y px-3 py-2", className)}
					{...rest}
				/>
			}
		/>
	);
}
