import type { ReactNode } from "react";

export interface Option<Value extends string = string> {
	value: Value;
	label: string;
	description?: string;
	icon?: ReactNode;
	disabled?: boolean;
}

export interface OptionGroup<Value extends string = string> {
	label: string;
	items: Option<Value>[];
}

export type Options<Value extends string = string> = readonly Option<Value>[] | readonly OptionGroup<Value>[];

export function isGrouped<Value extends string>(options: Options<Value>): options is readonly OptionGroup<Value>[] {
	const first = options[0];
	return first !== undefined && "items" in first;
}

export function flatten<Value extends string>(options: Options<Value>): Option<Value>[] {
	return isGrouped(options) ? options.flatMap((group) => group.items) : [...options];
}
