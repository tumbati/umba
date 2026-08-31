"use client";

import { type Country, countries, findCountryByCode } from "@tumbati/countries-metadata";
import { cn } from "../../lib/utils";
import { Combobox, ComboboxContent, ComboboxEmpty, ComboboxInput, ComboboxItem, ComboboxList } from "./combobox";
import { Flag } from "./flag";
import { InputGroupAddon } from "./input-group";
import { Label } from "./label";

/** The country's English name, or the code itself when it is not a country we know. */
export function countryName(code: string | null | undefined): string | null {
	if (!code) return null;
	return findCountryByCode(code.toUpperCase())?.name ?? code;
}

const HOME = "MW";

const ordered: Country[] = [...countries].sort((a, b) => {
	if (a.code === HOME) return -1;
	if (b.code === HOME) return 1;
	return a.name.localeCompare(b.name);
});

export interface CountryPickerProps {
	/** ISO 3166-1 alpha-2 code. */
	value?: string | null;
	onValueChange?: (code: string | null) => void;
	label?: React.ReactNode;
	placeholder?: string;
	disabled?: boolean;
	required?: boolean;
	id?: string;
	name?: string;
	className?: string;
	containerClassName?: string;
}

/**
 * A searchable country select over the bundled country metadata, with the flag beside each name.
 * The value is the alpha-2 code; matching is on the country's name or code.
 */
function CountryPicker({
	value,
	onValueChange,
	label,
	placeholder = "Select country",
	disabled,
	required,
	id,
	name,
	className,
	containerClassName,
}: CountryPickerProps) {
	const selected = value ? (findCountryByCode(value.toUpperCase()) ?? null) : null;

	const control = (
		<Combobox
			items={ordered}
			value={selected}
			onValueChange={(next: Country | null) => onValueChange?.(next?.code ?? null)}
			itemToStringLabel={(item: Country) => item.name}
			isItemEqualToValue={(a: Country, b: Country) => a.code === b.code}
			filter={(item: Country, query: string) => {
				const term = query.trim().toLowerCase();
				return item.name.toLowerCase().includes(term) || item.code.toLowerCase() === term;
			}}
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
			>
				{selected && (
					<InputGroupAddon align="inline-start">
						<Flag code={selected.code} />
					</InputGroupAddon>
				)}
			</ComboboxInput>
			<ComboboxContent>
				<ComboboxEmpty>No country matches.</ComboboxEmpty>
				<ComboboxList>
					{(item: Country) => (
						<ComboboxItem key={item.code} value={item}>
							<Flag code={item.code} />
							<span className="truncate">{item.name}</span>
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

export { CountryPicker };
