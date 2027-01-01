import {
	Button,
	DatePicker,
	Field,
	FormWizard,
	type ImportField,
	ImportWizard,
	Input,
	NumberInput,
	RadioGroup,
	Select,
	SignaturePad,
	SortableList,
	TagInput,
	toast,
} from "@tumbati/umba-ui";

import { MapView } from "@tumbati/umba-ui/map-view";
import { QrCode } from "@tumbati/umba-ui/qr-code";
import { QrScanner } from "@tumbati/umba-ui/qr-scanner";
import { useState } from "react";
export const carFields: ImportField[] = [
	{ key: "name", label: "Car", required: true, example: "Toyota Axio" },
	{ key: "buyer", label: "Buyer", required: true, aliases: ["Client", "Customer"], example: "Grace Mbewe" },
	{
		key: "price",
		label: "Price",
		hint: "In Malawian kwacha",
		aliases: ["Price (MWK)", "Cost"],
		example: "9000000",
		validate: (value) => (Number(value.replaceAll(",", "")) > 0 ? null : "Enter a number, such as 9000000."),
	},
	{
		key: "arrival",
		label: "Arrival date",
		aliases: ["Arrival"],
		example: "2027-01-18",
		validate: (value) => (/^\d{4}-\d{2}-\d{2}$/.test(value) ? null : "Enter a date, such as 2027-01-18."),
	},
];

export const importWizard = {
	Default() {
		return (
			<ImportWizard
				className="w-full"
				fields={carFields}
				templateName="cars-template.csv"
				onImport={(records) => toast.success(`${records.length} cars imported`)}
			/>
		);
	},
};

export const formWizard = {
	Default() {
		return (
			<FormWizard
				label="Add a car"
				submitLabel="Add car"
				className="w-full max-w-2xl"
				onSubmit={(event) => {
					event.preventDefault();
					toast.success(`${new FormData(event.currentTarget).get("name")} added`);
				}}
				steps={[
					{
						label: "Car",
						content: (
							<div className="grid gap-4 sm:grid-cols-2">
								<Field label="Name" required>
									<Input name="name" required placeholder="Toyota Axio" />
								</Field>
								<Field label="Price">
									<NumberInput name="price" currency="MWK" decimals={0} />
								</Field>
							</div>
						),
					},
					{
						label: "Shipping",
						content: (
							<div className="grid gap-4 sm:grid-cols-2">
								<Field label="Port" required>
									<Select
										name="port"
										required
										options={[
											{ value: "dar", label: "Dar es Salaam" },
											{ value: "beira", label: "Beira" },
										]}
									/>
								</Field>
								<Field label="Arrival date">
									<DatePicker name="arrival" />
								</Field>
							</div>
						),
					},
					{
						label: "Delivery",
						content: (
							<Field label="Delivery option">
								<RadioGroup
									variant="cards"
									name="delivery"
									defaultValue="home"
									options={[
										{ value: "home", label: "Home delivery" },
										{ value: "yard", label: "Yard collection" },
									]}
								/>
							</Field>
						),
					},
				]}
			/>
		);
	},
};

export const signaturePad = {
	Default() {
		return (
			<form
				className="grid w-full max-w-lg gap-4"
				onSubmit={(event) => {
					event.preventDefault();
					toast.success("Handover confirmed");
				}}
			>
				<SignaturePad required name="signature" label="Buyer signature" />
				<Button type="submit" variant="primary" className="justify-self-end">
					Confirm handover
				</Button>
			</form>
		);
	},
};

export const qrCodes = {
	Code() {
		return <QrCode value="https://example.com/cars/TMB-2041" label="QR code for TMB-2041" />;
	},
	Scanner() {
		return <QrScanner onScan={(value) => toast(value)} />;
	},
};

export const sortableList = {
	Default() {
		const [stops, setStops] = useState([
			{ id: "dar", name: "Dar es Salaam", detail: "Collect six cars" },
			{ id: "mbeya", name: "Mbeya", detail: "Overnight stop" },
			{ id: "songwe", name: "Songwe border", detail: "Customs clearance" },
			{ id: "lilongwe", name: "Lilongwe", detail: "Deliver to the yard" },
		]);

		return (
			<SortableList
				name="stops"
				label="Delivery stops"
				items={stops}
				onItemsChange={setStops}
				className="w-full max-w-md"
				renderItem={({ name, detail }) => (
					<div className="flex flex-wrap items-baseline justify-between gap-x-4">
						<span className="font-medium">{name}</span>
						<span className="text-ui text-muted-foreground">{detail}</span>
					</div>
				)}
			/>
		);
	},
};

export const tagInput = {
	Emails() {
		return (
			<Field label="Send the report to" hint="Press Enter or type a comma after each address." className="w-full max-w-md">
				<TagInput
					name="recipients"
					defaultValue={["amara@example.com", "thoko@example.com"]}
					validate={(value) => (/^\S+@\S+\.\S+$/.test(value) ? null : `${value} is not a valid email address.`)}
				/>
			</Field>
		);
	},
	Limit() {
		return (
			<Field label="Labels" hint="Up to three labels." className="w-full max-w-md">
				<TagInput max={3} defaultValue={["hybrid", "low mileage"]} />
			</Field>
		);
	},
};

export const mapView = {
	Route() {
		return (
			<MapView
				label="Delivery route"
				places={[
					{ id: "dar", label: "Dar es Salaam", position: [-6.82, 39.29], detail: "Collected on 18 January", tone: "success" },
					{ id: "songwe", label: "Songwe border", position: [-9.59, 33.77], detail: "Customs clearance", tone: "warning" },
					{ id: "lilongwe", label: "Lilongwe", position: [-13.96, 33.79], detail: "Expected on 22 January", tone: "info" },
				]}
				route={[
					[-6.82, 39.29],
					[-7.77, 35.69],
					[-8.91, 33.46],
					[-9.59, 33.77],
					[-11.46, 34.02],
					[-13.96, 33.79],
				]}
				tiles={{
					url: "https://tile.openstreetmap.org/{z}/{x}/{y}.png",
					attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
				}}
			/>
		);
	},
};
