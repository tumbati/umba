import {
	type LineItem,
	LineItems,
} from "@tumbati/umba-ui";

export const invoiceItems: LineItem[] = [
	{ id: "car", description: "Toyota Axio, 2019", quantity: 1, price: 5200 },
	{ id: "freight", description: "Freight, Yokohama to Dar es Salaam", quantity: 1, price: 1450 },
	{ id: "storage", description: "Port storage, per day", quantity: 3, price: 42.5 },
];

export const lineItems = {
	Default() {
		return <LineItems name="items" currency="USD" defaultValue={invoiceItems} className="w-full" />;
	},
	WithTax() {
		return (
			<LineItems
				currency="MWK"
				decimals={0}
				taxRate={0.165}
				taxLabel="VAT"
				defaultValue={[{ id: "clearing", description: "Customs clearance", quantity: 1, price: 350000 }]}
				className="w-full"
			/>
		);
	},
	Empty() {
		return <LineItems currency="USD" className="w-full" />;
	},
};
