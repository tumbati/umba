"use client";

import { Field } from "@base-ui/react/field";
import type { ReactNode } from "react";
import { cn } from "./cn";
import { hintClass } from "./field";

export function ChoiceRow({
	control,
	label,
	description,
	disabled,
	trailing = false,
	className,
}: {
	control: ReactNode;
	label: ReactNode;
	description?: ReactNode;
	disabled?: boolean;
	trailing?: boolean;
	className?: string;
}) {
	return (
		<Field.Root
			disabled={disabled}
			className={cn("flex items-start gap-2.5", trailing && "flex-row-reverse justify-between gap-6", className)}
		>
			{control}
			<div className="grid min-w-0 gap-0.5">
				<Field.Label className="text-sm leading-[1.125rem] font-medium data-disabled:opacity-55">{label}</Field.Label>
				{description ? <Field.Description className={hintClass}>{description}</Field.Description> : null}
			</div>
		</Field.Root>
	);
}
