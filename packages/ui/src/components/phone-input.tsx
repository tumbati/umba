"use client";

import { type Country, countries } from "@tumbati/countries-metadata";
import { type CountryCode, parsePhoneNumberFromString } from "libphonenumber-js";
import { ChevronDown } from "lucide-react";
import { useState } from "react";
import { cn } from "./cn";
import { Input, SearchInput } from "./input";
import { Popover } from "./popover";
import { optionClass } from "./styles";

function countryOf(code: string | undefined): Country | undefined {
	return countries.find((country) => country.code === code);
}

function parse(text: string, country: Country | undefined) {
	return text.trim() ? parsePhoneNumberFromString(text, country?.code as CountryCode | undefined) : undefined;
}

/** Values are written in international form, such as +265991234567. */
export function PhoneInput({
	name,
	defaultValue = "",
	defaultCountry,
	onValueChange,
	required,
	disabled,
	className,
	"aria-label": ariaLabel,
}: {
	name?: string;
	defaultValue?: string;
	/** An ISO 3166-1 alpha-2 code, such as MW. */
	defaultCountry: string;
	/** `valid` is false while the number is incomplete. */
	onValueChange?: (value: string, valid: boolean) => void;
	required?: boolean;
	disabled?: boolean;
	className?: string;
	"aria-label"?: string;
}) {
	const [country, setCountry] = useState(
		() => countryOf(parse(defaultValue, undefined)?.country) ?? countryOf(defaultCountry),
	);
	const [text, setText] = useState(() => parse(defaultValue, country)?.formatNational() ?? defaultValue);
	const [open, setOpen] = useState(false);
	const [query, setQuery] = useState("");

	const wanted = query.trim().toLowerCase();
	const shown = countries.filter(
		({ name: label, code, dial_code }) =>
			label.toLowerCase().includes(wanted) || code.toLowerCase() === wanted || dial_code.includes(wanted),
	);
	const international = (value: string, from: Country | undefined) => parse(value, from)?.number ?? value.trim();

	function change(nextText: string, nextCountry: Country | undefined) {
		const dialled = nextText.trim().startsWith("+") ? countryOf(parse(nextText, undefined)?.country) : undefined;
		const from = dialled ?? nextCountry;

		setText(nextText);
		setCountry(from);
		onValueChange?.(international(nextText, from), parse(nextText, from)?.isValid() ?? false);
	}

	return (
		<>
			<Input
				type="tel"
				inputMode="tel"
				autoComplete="tel"
				aria-label={ariaLabel}
				required={required}
				disabled={disabled}
				value={text}
				className={cn("tabular-nums", className)}
				onValueChange={(next) => change(next, country)}
				prefix={
					<Popover
						label="Countries"
						open={open}
						onOpenChange={(next) => {
							setQuery("");
							setOpen(next);
						}}
						sideOffset={10}
						className="w-72 p-1.5"
						trigger={
							<button
								type="button"
								disabled={disabled}
								aria-label={country ? `Country is ${country.name}, ${country.dial_code}` : "Choose a country"}
								className="-ml-1.5 flex h-7 items-center gap-1.5 rounded-md px-1.5 text-foreground hover:bg-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
							>
								<span aria-hidden="true">{country?.flag}</span>
								{country?.dial_code}
								<ChevronDown aria-hidden="true" className="size-3 text-muted-foreground" />
							</button>
						}
					>
						<SearchInput value={query} onValueChange={setQuery} placeholder="Search countries" />
						<ul className="mt-1.5 max-h-60 overflow-y-auto overscroll-contain">
							{shown.map((option) => (
								<li key={option.code}>
									<button
										type="button"
										aria-pressed={option.code === country?.code}
										onClick={() => {
											change(text, option);
											setOpen(false);
										}}
										className={cn(
											optionClass,
											"w-full text-left hover:bg-accent focus-visible:bg-accent aria-pressed:font-medium",
										)}
									>
										<span aria-hidden="true">{option.flag}</span>
										<span className="min-w-0 flex-1 truncate">{option.name}</span>
										<span className="text-muted-foreground tabular-nums">{option.dial_code}</span>
									</button>
								</li>
							))}
							{shown.length === 0 ? (
								<li className="px-2.5 py-1.5 text-ui text-muted-foreground">No matches found.</li>
							) : null}
						</ul>
					</Popover>
				}
			/>
			{name ? <input type="hidden" name={name} value={international(text, country)} /> : null}
		</>
	);
}
