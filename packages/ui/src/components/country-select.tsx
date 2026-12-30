"use client";

import { type Country, countries } from "@tumbati/countries-metadata";
import { Combobox } from "./combobox";
import type { Option } from "./option";

export function countryOption(country: Country): Option {
	return { value: country.code, label: country.name, icon: <span aria-hidden="true">{country.flag}</span> };
}

const options = countries.map(countryOption);

/** Values are ISO 3166-1 alpha-2 codes, such as MW. */
export function CountrySelect({
	value,
	defaultValue,
	onValueChange,
	placeholder = "Search countries",
	...props
}: {
	value?: string | null;
	defaultValue?: string;
	onValueChange?: (code: string | null) => void;
	name?: string;
	placeholder?: string;
	required?: boolean;
	disabled?: boolean;
	className?: string;
	"aria-label"?: string;
}) {
	const find = (code: string | null | undefined) => options.find((option) => option.value === code) ?? null;

	return (
		<Combobox
			options={options}
			value={value === undefined ? undefined : find(value)}
			defaultValue={find(defaultValue)}
			onValueChange={(option) => onValueChange?.(option?.value ?? null)}
			placeholder={placeholder}
			{...props}
		/>
	);
}
