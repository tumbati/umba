"use client";

import { Checkbox as CheckboxPrimitive } from "@base-ui/react/checkbox";
import { CheckboxGroup as CheckboxGroupPrimitive } from "@base-ui/react/checkbox-group";
import { Check, Minus } from "lucide-react";
import type { ReactNode } from "react";
import { ChoiceRow } from "./choice-row";
import { cn } from "./cn";
import type { Option } from "./option";
import { focusRing } from "./styles";

export type CheckboxProps = Omit<CheckboxPrimitive.Root.Props, "className" | "render" | "children"> & {
	label?: ReactNode;
	description?: ReactNode;
	className?: string;
};

export function Checkbox({ label, description, className, ...props }: CheckboxProps) {
	const box = (
		<CheckboxPrimitive.Root
			className={cn(
				"relative flex size-4.5 shrink-0 items-center justify-center rounded-sm border border-border-strong bg-field pointer-coarse:size-5",
				"transition-[background-color,border-color] duration-150 after:absolute after:-inset-2",
				"data-checked:border-selected data-checked:bg-selected data-checked:text-selected-foreground",
				"data-indeterminate:border-selected data-indeterminate:bg-selected data-indeterminate:text-selected-foreground",
				"data-disabled:cursor-not-allowed data-disabled:opacity-55 data-invalid:border-destructive",
				focusRing,
				label ? undefined : className,
			)}
			{...props}
		>
			<CheckboxPrimitive.Indicator className="transition-[scale,opacity] duration-150 ease-soft data-starting-style:scale-50 data-starting-style:opacity-0">
				{props.indeterminate ? (
					<Minus aria-hidden="true" strokeWidth={3} className="size-3" />
				) : (
					<Check aria-hidden="true" strokeWidth={3} className="size-3" />
				)}
			</CheckboxPrimitive.Indicator>
		</CheckboxPrimitive.Root>
	);

	return label ? (
		<ChoiceRow control={box} label={label} description={description} disabled={props.disabled} className={className} />
	) : (
		box
	);
}

export function CheckboxGroup({
	options,
	className,
	...props
}: Omit<CheckboxGroupPrimitive.Props, "className" | "children" | "render"> & {
	options: Option[];
	className?: string;
}) {
	return (
		<CheckboxGroupPrimitive className={cn("grid gap-2.5", className)} {...props}>
			{options.map(({ value, label, description, disabled }) => (
				<Checkbox key={value} value={value} label={label} description={description} disabled={disabled} />
			))}
		</CheckboxGroupPrimitive>
	);
}
