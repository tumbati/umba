"use client";

import { useId } from "react";
import { cn } from "./cn";
import type { Option } from "./option";

export function SegmentedControl<Value extends string>({
	label,
	options,
	value,
	onValueChange,
	iconOnly = false,
	size = "md",
	className,
}: {
	label: string;
	options: readonly Option<Value>[];
	value: Value;
	onValueChange: (value: Value) => void;
	iconOnly?: boolean;
	size?: "sm" | "md";
	className?: string;
}) {
	const name = useId();

	return (
		<div
			role="radiogroup"
			aria-label={label}
			className={cn("relative inline-grid shrink-0 auto-cols-fr grid-flow-col rounded-lg bg-muted p-0.5", className)}
		>
			<span
				aria-hidden="true"
				className="absolute inset-y-0.5 left-0.5 rounded-md bg-card shadow-raised transition-transform duration-250 ease-soft"
				style={{
					width: `calc((100% - 0.25rem) / ${options.length})`,
					transform: `translateX(${options.findIndex((option) => option.value === value) * 100}%)`,
				}}
			/>
			{options.map((option) => (
				<label
					key={option.value}
					title={iconOnly ? option.label : undefined}
					className={cn(
						"relative inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-md text-ui font-medium text-muted-foreground transition-colors select-none hover:text-foreground",
						"has-checked:text-foreground has-disabled:pointer-events-none has-disabled:opacity-50 has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-ring",
						"[&_svg:not([class*='size-'])]:size-4",
						size === "sm" ? "h-6 px-2 pointer-coarse:h-8" : "h-8 px-3 pointer-coarse:h-10",
					)}
				>
					<input
						type="radio"
						className="sr-only"
						name={name}
						value={option.value}
						checked={option.value === value}
						disabled={option.disabled}
						onChange={() => onValueChange(option.value)}
					/>
					{option.icon}
					<span className={iconOnly ? "sr-only" : undefined}>{option.label}</span>
				</label>
			))}
		</div>
	);
}
