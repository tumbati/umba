"use client";

import {
	Button,
	Checkbox,
	CheckboxGroup,
	Combobox,
	type DateRange,
	DatePicker,
	DateRangePicker,
	Field,
	Fieldset,
	FileUpload,
	Input,
	MultiCombobox,
	MultiSelect,
	NumberInput,
	OtpInput,
	PasswordInput,
	RadioGroup,
	SearchInput,
	Select,
	Slider,
	Switch,
	Textarea,
	TextLink,
} from "@tumbati/tola-ui";
import { CountrySelect } from "@tumbati/tola-ui/country-select";
import { PhoneInput } from "@tumbati/tola-ui/phone-input";
import { Mail } from "lucide-react";
import { useState } from "react";

const towns = ["Blantyre", "Kasungu", "Lilongwe", "Mangochi", "Mzuzu", "Salima", "Zomba"].map((label) => ({
	value: label.toLowerCase(),
	label,
}));

const roles = [
	{ value: "viewer", label: "Viewer", description: "Can read everything." },
	{ value: "editor", label: "Editor", description: "Can change records." },
	{ value: "owner", label: "Owner", description: "Can manage people and billing." },
];

export const field = {
	Default() {
		return (
			<Field label="Company name" hint="This appears on every invoice." required className="w-full max-w-sm">
				<Input placeholder="Tumbati" required />
			</Field>
		);
	},
	Error() {
		return (
			<Field label="Email" error="Enter an address such as name@example.com." className="w-full max-w-sm">
				<Input defaultValue="amara@" />
			</Field>
		);
	},
	Fieldset() {
		return (
			<Fieldset title="Contact" description="Who we call about a delivery." columns={2} className="w-full">
				<Field label="First name">
					<Input />
				</Field>
				<Field label="Last name">
					<Input />
				</Field>
			</Fieldset>
		);
	},
};

export const input = {
	Affixes() {
		return (
			<div className="grid w-full max-w-sm gap-3">
				<Input aria-label="Email" prefix={<Mail aria-hidden="true" />} placeholder="name@example.com" />
				<Input aria-label="Distance" suffix="km" defaultValue="48,200" numeric />
			</div>
		);
	},
	Search() {
		return <SearchInput shortcut="/" placeholder="Search cars" className="max-w-sm" />;
	},
	Password() {
		return (
			<Field label="Password" aside={<TextLink href="#">Forgotten?</TextLink>} className="w-full max-w-sm">
				<PasswordInput />
			</Field>
		);
	},
	Textarea() {
		return (
			<Field label="Notes" className="w-full max-w-sm">
				<Textarea placeholder="Anything the driver should know" />
			</Field>
		);
	},
};

export const numberInput = {
	Currency() {
		return (
			<Field label="Budget" className="w-full max-w-60">
				<NumberInput currency="MWK" decimals={0} defaultValue={18500000} />
			</Field>
		);
	},
	Steppers() {
		return (
			<Field label="Seats" className="w-full max-w-40">
				<NumberInput steppers min={1} max={9} defaultValue={5} />
			</Field>
		);
	},
};

export const select = {
	Default() {
		return (
			<Field label="Role" className="w-full max-w-60">
				<Select options={roles} defaultValue="viewer" />
			</Field>
		);
	},
	Grouped() {
		return (
			<Field label="Port" className="w-full max-w-60">
				<Select
					placeholder="Choose a port"
					options={[
						{ label: "Mozambique", items: [{ value: "beira", label: "Beira" }, { value: "nacala", label: "Nacala" }] },
						{ label: "Tanzania", items: [{ value: "dar", label: "Dar es Salaam" }] },
					]}
				/>
			</Field>
		);
	},
	Multiple() {
		return (
			<Field label="Towns" className="w-full max-w-60">
				<MultiSelect options={towns} defaultValue={["lilongwe", "mzuzu"]} />
			</Field>
		);
	},
};

export const combobox = {
	Default() {
		return (
			<Field label="Town" className="w-full max-w-72">
				<Combobox options={towns} placeholder="Search towns" />
			</Field>
		);
	},
	Server() {
		return (
			<Field label="Town" hint="Results arrive from a server, and a new town can be added." className="w-full max-w-72">
				<Combobox
					search={async (query) => {
						await new Promise((resolve) => setTimeout(resolve, 500));
						return towns.filter((town) => town.label.toLowerCase().includes(query.toLowerCase()));
					}}
					onCreate={(label) => ({ value: label.toLowerCase(), label })}
				/>
			</Field>
		);
	},
	Multiple() {
		return (
			<Field label="Delivery towns" className="w-full max-w-sm">
				<MultiCombobox options={towns} defaultValue={towns.slice(1, 3)} />
			</Field>
		);
	},
	Country() {
		return (
			<Field label="Country" className="w-full max-w-72">
				<CountrySelect defaultValue="MW" />
			</Field>
		);
	},
};

export const datePicker = {
	Default() {
		return (
			<Field label="Arrival" className="w-full max-w-60">
				<DatePicker defaultValue="2026-12-30" />
			</Field>
		);
	},
	Range() {
		const [range, setRange] = useState<DateRange | null>({ from: "2026-12-01", to: "2026-12-30" });

		return (
			<DateRangePicker
				aria-label="Reporting period"
				value={range}
				onValueChange={setRange}
				presets={[
					{ label: "December", range: { from: "2026-12-01", to: "2026-12-31" } },
					{ label: "This year", range: { from: "2026-01-01", to: "2026-12-31" } },
				]}
			/>
		);
	},
};

export const choices = {
	Checkbox() {
		return (
			<div className="grid gap-4">
				<Checkbox defaultChecked label="Include insurance" description="Adds cover from port to delivery." />
				<Checkbox indeterminate label="All documents" />
				<Checkbox disabled label="Express clearing" />
			</div>
		);
	},
	CheckboxGroup() {
		return (
			<Field label="Notify me about">
				<CheckboxGroup
					defaultValue={["arrival"]}
					options={[
						{ value: "arrival", label: "Arrivals" },
						{ value: "payment", label: "Payments" },
					]}
				/>
			</Field>
		);
	},
	Radio() {
		return (
			<Field label="Role">
				<RadioGroup options={roles} defaultValue="editor" />
			</Field>
		);
	},
	RadioCards() {
		return (
			<Field label="Role" className="w-full">
				<RadioGroup variant="cards" options={roles} defaultValue="editor" />
			</Field>
		);
	},
	Switch() {
		return (
			<div className="w-full max-w-sm divide-y *:py-3">
				<Switch defaultChecked label="Email alerts" description="Sent when a car clears customs." />
				<Switch label="Weekly summary" description="Sent every Monday." />
			</div>
		);
	},
};

export const slider = {
	Default() {
		return <Slider showValue aria-label="Deposit" defaultValue={40} className="max-w-sm" />;
	},
	Range() {
		return <Slider showValue aria-label="Price range" defaultValue={[20, 70]} className="max-w-sm" />;
	},
};

export const specialInputs = {
	Phone() {
		return (
			<Field label="Phone" className="w-full max-w-72">
				<PhoneInput defaultCountry="MW" defaultValue="+265991234567" />
			</Field>
		);
	},
	OneTimeCode() {
		return (
			<Field label="Verification code" hint="We sent it to your phone.">
				<OtpInput />
			</Field>
		);
	},
};

export const fileUpload = {
	Default() {
		return (
			<div className="grid w-full max-w-md gap-4">
				<FileUpload multiple accept={[".pdf", "image/*"]} hint="PDF files or photos, up to 20 MB each" />
				<Button variant="primary" className="justify-self-end">
					Upload
				</Button>
			</div>
		);
	},
};
