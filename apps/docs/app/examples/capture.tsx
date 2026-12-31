import {
	type ImportField,
	ImportWizard,
	toast,
} from "@tumbati/umba-ui";

export const carFields: ImportField[] = [
	{ key: "name", label: "Car", required: true, example: "Toyota Axio" },
	{ key: "buyer", label: "Buyer", required: true, aliases: ["Client", "Customer"], example: "Grace Mbewe" },
	{
		key: "price",
		label: "Price",
		hint: "In US dollars",
		aliases: ["Price (USD)", "Cost"],
		example: "5200",
		validate: (value) => (Number(value.replaceAll(",", "")) > 0 ? null : "Enter a number, such as 5200."),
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
