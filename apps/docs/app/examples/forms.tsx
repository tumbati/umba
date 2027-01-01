import {
	Button,
	Checkbox,
	CheckboxGroup,
	Combobox,
	type DateRange,
	DatePicker,
	DateRangePicker,
	DateTimePicker,
	Field,
	Fieldset,
	FileUpload,
	InlineEdit,
	Input,
	MultiCombobox,
	MultiSelect,
	NumberInput,
	OtpInput,
	PasswordInput,
	RadioGroup,
	SaveBar,
	SearchInput,
	Select,
	Slider,
	Switch,
	Textarea,
	TextLink,
	TimePicker,
	toast,
} from "@tumbati/umba-ui";
import { CountrySelect } from "@tumbati/umba-ui/country-select";
import { PhoneInput } from "@tumbati/umba-ui/phone-input";
import { Mail } from "lucide-react";
import { type FormEvent, useState } from "react";

const towns = ["Blantyre", "Kasungu", "Lilongwe", "Mangochi", "Mzuzu", "Salima", "Zomba"].map((label) => ({
	value: label.toLowerCase(),
	label,
}));

const roles = [
	{ value: "viewer", label: "Viewer", description: "Can view all records." },
	{ value: "editor", label: "Editor", description: "Can edit records." },
	{ value: "owner", label: "Owner", description: "Can manage members and billing." },
];

export const field = {
	Default() {
		return (
			<Field label="Company name" hint="Displayed on invoices." required className="w-full max-w-sm">
				<Input placeholder="Tumbati" required />
			</Field>
		);
	},
	Error() {
		return (
			<Field label="Email" error="Enter a valid email address, such as name@example.com." className="w-full max-w-sm">
				<Input defaultValue="amara@" />
			</Field>
		);
	},
	Fieldset() {
		return (
			<Fieldset title="Contact" description="The contact person for deliveries." columns={2} className="w-full">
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
			<Field label="Password" aside={<TextLink href="#">Forgotten password</TextLink>} className="w-full max-w-sm">
				<PasswordInput />
			</Field>
		);
	},
	Textarea() {
		return (
			<Field label="Notes" className="w-full max-w-sm">
				<Textarea placeholder="Delivery instructions for the driver" />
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
			<Field label="Town" hint="Search for a town, or add a new one." className="w-full max-w-72">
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

export const checkbox = {
	Default() {
		return <Checkbox defaultChecked label="Include insurance" description="Covers the car from the port to delivery." />;
	},
	Group() {
		return (
			<Field label="Notification types">
				<CheckboxGroup
					defaultValue={["arrival"]}
					options={[
						{ value: "arrival", label: "Arrivals" },
						{ value: "payment", label: "Payments" },
						{ value: "delay", label: "Delays" },
					]}
				/>
			</Field>
		);
	},
	SelectAll() {
		const documents = ["Invoice", "Insurance certificate", "Customs declaration"];
		const [chosen, setChosen] = useState(["Invoice"]);
		const all = chosen.length === documents.length;

		return (
			<div className="grid gap-3">
				<Checkbox
					label="All documents"
					checked={all}
					indeterminate={chosen.length > 0 && !all}
					onCheckedChange={(checked) => setChosen(checked ? documents : [])}
				/>
				<CheckboxGroup
					aria-label="Documents"
					className="pl-7"
					value={chosen}
					onValueChange={setChosen}
					options={documents.map((name) => ({ value: name, label: name }))}
				/>
			</div>
		);
	},
	Disabled() {
		return (
			<div className="grid gap-4">
				<Checkbox disabled label="Express customs clearance" />
				<Checkbox disabled defaultChecked label="Standard delivery" />
			</div>
		);
	},
};

export const radioGroup = {
	Default() {
		return (
			<Field label="Role">
				<RadioGroup options={roles} defaultValue="editor" />
			</Field>
		);
	},
	Cards() {
		return (
			<Field label="Role" className="w-full">
				<RadioGroup variant="cards" options={roles} defaultValue="editor" />
			</Field>
		);
	},
	DisabledOption() {
		return (
			<Field label="Delivery">
				<RadioGroup
					defaultValue="standard"
					options={[
						{ value: "standard", label: "Standard", description: "Arrives in five days." },
						{ value: "express", label: "Express", description: "Not available in this area.", disabled: true },
					]}
				/>
			</Field>
		);
	},
};

export const switchExample = {
	Default() {
		return <Switch defaultChecked label="Email alerts" />;
	},
	Settings() {
		return (
			<div className="w-full max-w-sm divide-y *:py-3">
				<Switch defaultChecked label="Email alerts" description="Sent when a car clears customs." />
				<Switch label="Weekly summary" description="Sent every Monday." />
			</div>
		);
	},
	WithoutLabel() {
		return <Switch defaultChecked aria-label="Publish the article" />;
	},
	Disabled() {
		return (
			<div className="w-full max-w-sm divide-y *:py-3">
				<Switch disabled label="Two-step sign-in" description="Managed by your organisation." />
				<Switch disabled defaultChecked label="Security alerts" description="These alerts are always sent." />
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

export const phoneInput = {
	Default() {
		return (
			<Field label="Phone number" className="w-full max-w-72">
				<PhoneInput defaultCountry="MW" defaultValue="+265991234567" />
			</Field>
		);
	},
	Validation() {
		const [message, setMessage] = useState("Enter a phone number.");

		return (
			<Field label="Phone number" hint={message} className="w-full max-w-72">
				<PhoneInput
					defaultCountry="MW"
					onValueChange={(value, valid) => setMessage(valid ? `The number is ${value}.` : "The number is incomplete.")}
				/>
			</Field>
		);
	},
	Disabled() {
		return (
			<Field label="Phone number" className="w-full max-w-72">
				<PhoneInput disabled defaultCountry="ZM" defaultValue="+260971234567" />
			</Field>
		);
	},
};

export const otpInput = {
	Default() {
		return (
			<Field label="Verification code" hint="Enter the code sent to your phone.">
				<OtpInput />
			</Field>
		);
	},
	Length() {
		return (
			<Field label="Collection code" hint="Enter the four digits on the receipt.">
				<OtpInput length={4} />
			</Field>
		);
	},
	Masked() {
		return (
			<Field label="PIN" hint="The digits are hidden as you type.">
				<OtpInput length={4} mask />
			</Field>
		);
	},
	OnComplete() {
		const [message, setMessage] = useState("The code is checked after the last digit.");

		return (
			<Field label="Verification code" hint={message}>
				<OtpInput onValueComplete={(code) => setMessage(`Checking the code ${code}.`)} />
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
					Upload files
				</Button>
			</div>
		);
	},
};

export const timePicker = {
	Default() {
		return (
			<Field label="Collection time" hint="Enter a time or select one from the list." className="w-full max-w-xs">
				<TimePicker defaultValue="09:30" min="08:00" max="17:00" />
			</Field>
		);
	},
	TwelveHours() {
		return (
			<Field label="Delivery time" className="w-full max-w-xs">
				<TimePicker clock="12" defaultValue="14:00" step={15} />
			</Field>
		);
	},
	DateAndTime() {
		return (
			<Field label="Collection date and time" className="w-full max-w-sm">
				<DateTimePicker name="pickup" defaultValue="2027-01-18T09:30" min="08:00" max="17:00" />
			</Field>
		);
	},
};

export const inlineEdit = {
	Default() {
		const [name, setName] = useState("Toyota Axio");

		return (
			<div className="w-full max-w-xs">
				<InlineEdit
					label="car name"
					value={name}
					validate={(next) => (next ? null : "Enter a car name.")}
					onSave={async (next) => {
						await new Promise((resolve) => setTimeout(resolve, 600));
						setName(next);
					}}
				/>
			</div>
		);
	},
	Empty() {
		const [plate, setPlate] = useState("");

		return (
			<div className="w-full max-w-xs">
				<InlineEdit label="number plate" value={plate} placeholder="Add a number plate" onSave={setPlate} />
			</div>
		);
	},
};

export const saveBar = {
	Default() {
		const [saved, setSaved] = useState("Lilongwe yard");
		const [name, setName] = useState(saved);

		function save(event: FormEvent) {
			event.preventDefault();
			setSaved(name);
			toast.success("Changes saved");
		}

		return (
			<form className="grid min-h-56 w-full max-w-xl content-between gap-6" onSubmit={save}>
				<Field label="Yard name" hint="Edit the name to display the save bar.">
					<Input value={name} onValueChange={setName} />
				</Field>
				<SaveBar open={name !== saved} onDiscard={() => setName(saved)} />
			</form>
		);
	},
	Problem() {
		return (
			<SaveBar
				open
				warnOnLeave={false}
				problem="Unable to save the changes. Check your connection and try again."
				className="w-full"
				onSave={() => toast("Saving changes")}
				onDiscard={() => toast("Changes discarded")}
			/>
		);
	},
};
