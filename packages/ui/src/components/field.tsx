"use client";

import { Field as FieldPrimitive } from "@base-ui/react/field";
import { Fieldset as FieldsetPrimitive } from "@base-ui/react/fieldset";
import { createContext, type ReactNode, useContext, useEffect, useState } from "react";
import { cn } from "./cn";

export interface FieldProps {
	label: ReactNode;
	hint?: ReactNode;
	error?: ReactNode;
	required?: boolean;
	/** Shown beside the label, such as a link to reset a password. */
	aside?: ReactNode;
	name?: string;
	disabled?: boolean;
	className?: string;
	children: ReactNode;
}

const GroupContext = createContext<(grouped: boolean) => void>(() => {});

/** Marks the control as a group, which a label element cannot point at. */
export function useGroupLabel() {
	const setGrouped = useContext(GroupContext);

	useEffect(() => {
		setGrouped(true);
		return () => setGrouped(false);
	}, [setGrouped]);
}

export const labelClass = "text-ui font-medium text-foreground data-disabled:opacity-55";
export const hintClass = "text-ui text-muted-foreground";

export function RequiredMark() {
	return (
		<span aria-hidden="true" className="ml-0.5 text-destructive">
			*
		</span>
	);
}

export function Field({ label, hint, error, required, aside, name, disabled, className, children }: FieldProps) {
	const [grouped, setGrouped] = useState(false);

	return (
		<FieldPrimitive.Root
			name={name}
			disabled={disabled}
			invalid={error ? true : undefined}
			className={cn("grid min-w-0 grid-cols-1 content-start gap-1.5", className)}
		>
			<div className="flex items-baseline justify-between gap-3">
				<FieldPrimitive.Label className={labelClass} nativeLabel={!grouped} render={grouped ? <div /> : undefined}>
					{label}
					{required ? <RequiredMark /> : null}
				</FieldPrimitive.Label>
				{aside ? <span className="text-ui">{aside}</span> : null}
			</div>
			<GroupContext value={setGrouped}>{children}</GroupContext>
			{hint && !error ? <FieldPrimitive.Description className={hintClass}>{hint}</FieldPrimitive.Description> : null}
			{error ? (
				<FieldPrimitive.Error match className="text-ui text-destructive">
					{error}
				</FieldPrimitive.Error>
			) : null}
		</FieldPrimitive.Root>
	);
}

const fieldsetColumns = { 1: "grid-cols-1", 2: "grid-cols-1 sm:grid-cols-2", 3: "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3" };

export function Fieldset({
	title,
	description,
	columns = 1,
	disabled,
	className,
	children,
}: {
	title: ReactNode;
	description?: ReactNode;
	columns?: 1 | 2 | 3;
	disabled?: boolean;
	className?: string;
	children: ReactNode;
}) {
	return (
		<FieldsetPrimitive.Root disabled={disabled} className={cn("grid min-w-0 grid-cols-1 gap-4", className)}>
			<div className="grid gap-0.5">
				<FieldsetPrimitive.Legend className="text-sm font-semibold tracking-tight">{title}</FieldsetPrimitive.Legend>
				{description ? <p className={hintClass}>{description}</p> : null}
			</div>
			<div className={cn("grid gap-4", fieldsetColumns[columns])}>{children}</div>
		</FieldsetPrimitive.Root>
	);
}
