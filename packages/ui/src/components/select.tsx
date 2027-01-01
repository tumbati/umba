"use client";

import { Select as SelectPrimitive } from "@base-ui/react/select";
import { Check, ChevronsUpDown } from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "./cn";
import { flatten, isGrouped, type Option, type Options } from "./option";
import { fieldFrame, fieldHeight, listSurface, optionClass, optionGroupLabel } from "./styles";

interface SharedProps<Value extends string> {
	options: Options<Value>;
	id?: string;
	name?: string;
	placeholder?: string;
	disabled?: boolean;
	required?: boolean;
	size?: "sm" | "md";
	className?: string;
	"aria-label"?: string;
}

export interface SelectProps<Value extends string> extends SharedProps<Value> {
	value?: Value | null;
	defaultValue?: Value | null;
	onValueChange?: (value: Value) => void;
}

export interface MultiSelectProps<Value extends string> extends SharedProps<Value> {
	value?: Value[];
	defaultValue?: Value[];
	onValueChange?: (value: Value[]) => void;
}

export function Select<Value extends string>({
	value,
	defaultValue,
	onValueChange,
	id,
	name,
	disabled,
	required,
	...view
}: SelectProps<Value>) {
	return (
		<SelectPrimitive.Root<Value>
			id={id}
			name={name}
			items={flatten(view.options)}
			value={value}
			defaultValue={defaultValue}
			disabled={disabled}
			required={required}
			onValueChange={(next) => next !== null && onValueChange?.(next)}
		>
			<SelectView {...view}>
				<SelectPrimitive.Value placeholder={view.placeholder ?? "Choose an option"} />
			</SelectView>
		</SelectPrimitive.Root>
	);
}

export function MultiSelect<Value extends string>({
	value,
	defaultValue,
	onValueChange,
	id,
	name,
	disabled,
	required,
	...view
}: MultiSelectProps<Value>) {
	const labels = new Map<string, string>(flatten(view.options).map((option) => [option.value, option.label]));

	return (
		<SelectPrimitive.Root<Value, true>
			multiple
			id={id}
			name={name}
			value={value}
			defaultValue={defaultValue}
			disabled={disabled}
			required={required}
			onValueChange={(next) => onValueChange?.(next)}
		>
			<SelectView {...view}>
				<SelectPrimitive.Value>
					{(chosen: Value[]) =>
						chosen.length === 0
							? (view.placeholder ?? "Choose options")
							: chosen.length > 2
								? `${chosen.length} selected`
								: chosen.map((item) => labels.get(item) ?? item).join(", ")
					}
				</SelectPrimitive.Value>
			</SelectView>
		</SelectPrimitive.Root>
	);
}

function SelectView<Value extends string>({
	options,
	size = "md",
	className,
	children,
	"aria-label": ariaLabel,
}: Pick<SharedProps<Value>, "options" | "size" | "className" | "aria-label"> & { children: ReactNode }) {
	return (
		<>
			<SelectPrimitive.Trigger
				aria-label={ariaLabel}
				className={cn(
					fieldFrame,
					fieldHeight,
					"flex items-center justify-between gap-2 pr-2.5 pl-3 text-left data-placeholder:text-muted-foreground",
					size === "sm" && "h-7 rounded-md pr-1.5 pl-2.5 text-ui",
					className,
				)}
			>
				<span className="min-w-0 truncate">{children}</span>
				<SelectPrimitive.Icon className="shrink-0 text-muted-foreground">
					<ChevronsUpDown aria-hidden="true" className="size-3.5" />
				</SelectPrimitive.Icon>
			</SelectPrimitive.Trigger>
			<SelectPrimitive.Portal>
				<SelectPrimitive.Positioner
					sideOffset={6}
					collisionPadding={8}
					alignItemWithTrigger={false}
					className="z-50 outline-none"
				>
					<SelectPrimitive.Popup className={listSurface}>
						<SelectPrimitive.List aria-label="Options">
							{isGrouped(options)
								? options.map((group) => (
										<SelectPrimitive.Group key={group.label}>
											<SelectPrimitive.GroupLabel className={optionGroupLabel}>
												{group.label}
											</SelectPrimitive.GroupLabel>
											{group.items.map((option) => (
												<SelectItem key={option.value} option={option} />
											))}
										</SelectPrimitive.Group>
									))
								: options.map((option) => <SelectItem key={option.value} option={option} />)}
						</SelectPrimitive.List>
					</SelectPrimitive.Popup>
				</SelectPrimitive.Positioner>
			</SelectPrimitive.Portal>
		</>
	);
}

function SelectItem({ option }: { option: Option }) {
	return (
		<SelectPrimitive.Item
			value={option.value}
			label={option.label}
			disabled={option.disabled}
			className={cn(optionClass, "pr-8")}
		>
			<OptionBody option={option}>
				<SelectPrimitive.ItemText>{option.label}</SelectPrimitive.ItemText>
			</OptionBody>
			<SelectPrimitive.ItemIndicator className="absolute right-2.5 text-selected-strong">
				<Check aria-hidden="true" className="size-3.5" />
			</SelectPrimitive.ItemIndicator>
		</SelectPrimitive.Item>
	);
}

export function OptionBody({ option, children }: { option: Option; children?: ReactNode }) {
	return (
		<>
			{option.icon ? <span className="flex text-muted-foreground">{option.icon}</span> : null}
			<span className="grid min-w-0">
				<span className="truncate">{children ?? option.label}</span>
				{option.description ? (
					<span className="truncate text-xs text-muted-foreground">{option.description}</span>
				) : null}
			</span>
		</>
	);
}
