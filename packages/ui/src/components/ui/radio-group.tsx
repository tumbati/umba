"use client";

import { Radio as RadioPrimitive } from "@base-ui/react/radio";
import { RadioGroup as RadioGroupPrimitive } from "@base-ui/react/radio-group";
import * as React from "react";
import { cn } from "../../lib/utils";

// ─── Types ────────────────────────────────────────────────────────────────────

export interface RadioOption {
	value: string;
	label: React.ReactNode;
	description?: React.ReactNode;
	disabled?: boolean;
}

export interface RadioGroupProps {
	options?: RadioOption[];
	value?: string;
	defaultValue?: string;
	onValueChange?: (value: string) => void;
	name?: string;
	disabled?: boolean;
	readOnly?: boolean;
	required?: boolean;
	label?: React.ReactNode;
	labelRight?: React.ReactNode;
	description?: React.ReactNode;
	error?: string;
	orientation?: "vertical" | "horizontal";
	id?: string;
	className?: string;
	containerClassName?: string;
	labelClassName?: string;
	descriptionClassName?: string;
	errorClassName?: string;
	/** Escape hatch — used only when `options` is not provided. */
	children?: React.ReactNode;
}

// ─── Smart wrapper (default export) ───────────────────────────────────────────

function RadioGroup({
	options,
	value,
	defaultValue,
	onValueChange,
	name,
	disabled,
	readOnly,
	required,
	label,
	labelRight,
	description,
	error,
	orientation = "vertical",
	id,
	className,
	containerClassName,
	labelClassName,
	descriptionClassName,
	errorClassName,
	children,
}: RadioGroupProps) {
	const generatedId = React.useId();
	const fieldId = id ?? generatedId;
	const descId = description ? `${fieldId}-desc` : undefined;
	const errId = error ? `${fieldId}-error` : undefined;
	const hasError = Boolean(error);

	return (
		<div className={cn("w-full", containerClassName)}>
			{label && (
				<div className="mb-1 flex items-center justify-between">
					<span
						id={`${fieldId}-label`}
						className={cn("block select-none font-medium text-sm leading-none", labelClassName)}
					>
						{label}
						{required && <span className="text-destructive"> *</span>}
					</span>
					{labelRight && <div className="text-sm">{labelRight}</div>}
				</div>
			)}
			{description && (
				<p id={descId} className={cn("mb-1.5 text-muted-foreground text-xs", descriptionClassName)}>
					{description}
				</p>
			)}
			<RadioGroupPrimitive
				value={value}
				defaultValue={defaultValue}
				onValueChange={(v) => onValueChange?.(v ?? "")}
				name={name}
				disabled={disabled}
				readOnly={readOnly}
				required={required}
				aria-labelledby={label ? `${fieldId}-label` : undefined}
				aria-describedby={[descId, errId].filter(Boolean).join(" ") || undefined}
				aria-invalid={hasError || undefined}
				className={cn(
					"flex gap-3",
					orientation === "vertical" ? "flex-col" : "flex-row flex-wrap items-center",
					className,
				)}
			>
				{options
					? options.map((opt) => <RadioGroupItem key={opt.value} option={opt} hasError={hasError} />)
					: children}
			</RadioGroupPrimitive>
			{error && (
				<p id={errId} className={cn("mt-1 text-destructive text-xs", errorClassName)}>
					{error}
				</p>
			)}
		</div>
	);
}

function RadioGroupItem({ option, hasError }: { option: RadioOption; hasError: boolean }) {
	const generatedId = React.useId();
	const optId = `radio-${generatedId}`;
	return (
		<div className="flex items-start gap-2.5">
			<Radio id={optId} value={option.value} disabled={option.disabled} hasError={hasError} />
			<label
				htmlFor={optId}
				className={cn(
					"flex flex-col gap-0.5 text-sm leading-none",
					option.disabled && "cursor-not-allowed opacity-50",
				)}
			>
				<span className="font-medium">{option.label}</span>
				{option.description && <span className="text-muted-foreground text-xs">{option.description}</span>}
			</label>
		</div>
	);
}

// ─── Primitive (escape hatch) ─────────────────────────────────────────────────

interface RadioProps extends RadioPrimitive.Root.Props<string> {
	hasError?: boolean;
}

function Radio({ className, hasError, ...props }: RadioProps) {
	return (
		<RadioPrimitive.Root
			data-slot="radio"
			aria-invalid={hasError || undefined}
			className={cn(
				"peer relative flex size-4 shrink-0 items-center justify-center rounded-full border border-input outline-none transition-colors after:absolute after:-inset-x-3 after:-inset-y-2 focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 data-checked:border-primary dark:bg-input/30 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40",
				className,
			)}
			{...props}
		>
			<RadioPrimitive.Indicator
				data-slot="radio-indicator"
				className="size-2 rounded-full bg-primary data-unchecked:hidden"
			/>
		</RadioPrimitive.Root>
	);
}

const RadioGroupRoot = RadioGroupPrimitive;

export { RadioGroup, RadioGroupRoot, Radio };
