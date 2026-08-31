"use client";

import { cn } from "../../lib/utils";
import { Combobox, ComboboxContent, ComboboxEmpty, ComboboxInput, ComboboxItem, ComboboxList } from "./combobox";
import { Label } from "./label";

export interface SearchSelectOption {
	value: string;
	display: string;
}

export interface SearchSelectProps {
	options: readonly SearchSelectOption[];
	value?: SearchSelectOption | null;
	onValueChange?: (option: SearchSelectOption | null) => void;
	/**
	 * Given when the caller does the filtering, typically on the server. The options are then shown
	 * exactly as passed rather than narrowed again in the browser.
	 */
	onSearchChange?: (query: string) => void;
	label?: React.ReactNode;
	placeholder?: string;
	emptyMessage?: string;
	loading?: boolean;
	disabled?: boolean;
	required?: boolean;
	id?: string;
	name?: string;
	className?: string;
	containerClassName?: string;
}

/**
 * A select whose options are typed into rather than scrolled through. Pass `onSearchChange` to own
 * the filtering, which is the only workable mode for a list too long to send to the browser.
 */
function SearchSelect({
	options,
	value,
	onValueChange,
	onSearchChange,
	label,
	placeholder,
	emptyMessage = "No match.",
	loading,
	disabled,
	required,
	id,
	name,
	className,
	containerClassName,
}: SearchSelectProps) {
	const control = (
		<Combobox
			items={options as SearchSelectOption[]}
			value={value ?? null}
			onValueChange={(next: SearchSelectOption | null) => onValueChange?.(next)}
			itemToStringLabel={(item: SearchSelectOption) => item.display}
			isItemEqualToValue={(a: SearchSelectOption, b: SearchSelectOption) => a.value === b.value}
			filter={onSearchChange ? null : undefined}
			onInputValueChange={(next: string) => onSearchChange?.(next)}
			disabled={disabled}
			required={required}
			name={name}
		>
			<ComboboxInput
				id={id}
				placeholder={placeholder}
				disabled={disabled}
				showClear
				className={cn("w-full", className)}
			/>
			<ComboboxContent>
				<ComboboxEmpty>{loading ? "Searching…" : emptyMessage}</ComboboxEmpty>
				<ComboboxList>
					{(item: SearchSelectOption) => (
						<ComboboxItem key={item.value} value={item}>
							{item.display}
						</ComboboxItem>
					)}
				</ComboboxList>
			</ComboboxContent>
		</Combobox>
	);

	if (!label) return control;

	return (
		<div className={cn("flex w-full flex-col gap-2", containerClassName)}>
			<Label htmlFor={id}>{label}</Label>
			{control}
		</div>
	);
}

export { SearchSelect };
