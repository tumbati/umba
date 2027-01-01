"use client";

import { Radio } from "@base-ui/react/radio";
import { RadioGroup as RadioGroupPrimitive } from "@base-ui/react/radio-group";
import { ChoiceRow } from "./choice-row";
import { cn } from "./cn";
import { useGroupLabel } from "./field";
import type { Option } from "./option";
import { focusRing } from "./styles";

const dotClass = cn(
	"relative flex size-4.5 shrink-0 items-center justify-center rounded-full border border-border-strong bg-field forced-color-adjust-none pointer-coarse:size-5",
	"transition-[background-color,border-color] duration-150 data-checked:border-selected data-checked:bg-selected",
	"data-disabled:cursor-not-allowed data-disabled:opacity-55 data-invalid:border-destructive",
	focusRing,
);

const cardClass = cn(
	"relative cursor-pointer rounded-xl bg-card p-4 shadow-raised transition-[background-color,box-shadow] duration-150 hover:bg-surface",
	"has-data-checked:bg-selected-muted has-data-checked:ring-1 has-data-checked:ring-selected",
	"has-data-disabled:pointer-events-none has-data-disabled:opacity-55",
);

export function RadioGroup<Value extends string>({
	options,
	variant = "list",
	onValueChange,
	className,
	...props
}: Omit<RadioGroupPrimitive.Props<Value>, "className" | "children" | "render" | "onValueChange"> & {
	options: readonly Option<Value>[];
	variant?: "list" | "cards";
	onValueChange?: (value: Value) => void;
	className?: string;
}) {
	useGroupLabel();
	const cards = variant === "cards";

	return (
		<RadioGroupPrimitive
			className={cn(
				"grid",
				cards ? "grid-cols-[repeat(auto-fit,minmax(min(100%,13rem),1fr))] gap-3" : "gap-2.5",
				className,
			)}
			onValueChange={(value) => onValueChange?.(value)}
			{...props}
		>
			{options.map((option) => (
				<ChoiceRow
					key={option.value}
					label={option.label}
					description={option.description}
					disabled={option.disabled}
					trailing={cards}
					className={cards ? cardClass : undefined}
					control={
						<Radio.Root
							value={option.value}
							disabled={option.disabled}
							className={cn(dotClass, cards ? "static after:absolute after:inset-0" : "after:absolute after:-inset-2")}
						>
							<Radio.Indicator className="size-1.5 rounded-full bg-selected-foreground transition-[scale] duration-150 ease-soft data-starting-style:scale-0" />
						</Radio.Root>
					}
				/>
			))}
		</RadioGroupPrimitive>
	);
}
