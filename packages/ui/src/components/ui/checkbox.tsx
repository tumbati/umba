"use client";

import { Checkbox as CheckboxPrimitive } from "@base-ui/react/checkbox";
import { CheckIcon } from "lucide-react";
import * as React from "react";
import { cn } from "../../lib/utils";

export interface CheckboxProps extends Omit<CheckboxPrimitive.Root.Props, "render"> {
	label?: React.ReactNode;
	labelPosition?: "left" | "right";
	/** Vertical alignment of the checkbox against the label. Use "start" for multi-line labels. */
	align?: "center" | "start";
	description?: React.ReactNode;
	error?: string;
	required?: boolean;
	containerClassName?: string;
	labelClassName?: string;
	descriptionClassName?: string;
	errorClassName?: string;
}

function Checkbox({
	className,
	label,
	labelPosition = "right",
	align = "center",
	description,
	error,
	required,
	containerClassName,
	labelClassName,
	descriptionClassName,
	errorClassName,
	id,
	disabled,
	...props
}: CheckboxProps) {
	const generatedId = React.useId();
	const fieldId = id ?? (label ? `checkbox-${generatedId}` : undefined);
	const descId = description ? `${fieldId}-desc` : undefined;
	const errId = error ? `${fieldId}-error` : undefined;
	const hasError = Boolean(error);
	const hasMeta = Boolean(label || description || error);

	const control = (
		<CheckboxPrimitive.Root
			id={fieldId}
			data-slot="checkbox"
			disabled={disabled}
			aria-describedby={[descId, errId].filter(Boolean).join(" ") || undefined}
			aria-invalid={hasError || undefined}
			className={cn(
				"peer relative flex size-4 shrink-0 items-center justify-center rounded-[4px] border border-input outline-none transition-colors after:absolute after:-inset-x-3 after:-inset-y-2 focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 disabled:cursor-not-allowed disabled:opacity-50 group-has-disabled/field:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 aria-invalid:aria-checked:border-primary data-checked:border-primary data-checked:bg-primary data-checked:text-primary-foreground dark:bg-input/30 dark:data-checked:bg-primary dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40",
				className,
			)}
			{...props}
		>
			<CheckboxPrimitive.Indicator
				data-slot="checkbox-indicator"
				className="grid place-content-center text-current transition-none [&>svg]:size-3.5"
			>
				<CheckIcon />
			</CheckboxPrimitive.Indicator>
		</CheckboxPrimitive.Root>
	);

	if (!hasMeta) return control;

	const labelNode = label && (
		<label
			htmlFor={fieldId}
			className={cn(
				"select-none font-medium text-sm leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-50",
				disabled && "cursor-not-allowed opacity-50",
				labelClassName,
			)}
		>
			{label}
			{required && <span className="text-destructive"> *</span>}
		</label>
	);

	return (
		<div className={cn("flex flex-col gap-1", containerClassName)}>
			<div className={cn("flex gap-2", align === "start" ? "items-start" : "items-center")}>
				{labelPosition === "left" && labelNode}
				{control}
				{labelPosition === "right" && labelNode}
			</div>
			{description && !error && (
				<p id={descId} className={cn("pl-6 text-muted-foreground text-xs", descriptionClassName)}>
					{description}
				</p>
			)}
			{error && (
				<p id={errId} className={cn("pl-6 text-destructive text-xs", errorClassName)}>
					{error}
				</p>
			)}
		</div>
	);
}

export { Checkbox };
