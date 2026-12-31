import {
	Button,
	type LineItem,
	LineItems,
	PrintBreak,
	PrintGroup,
	PrintLayout,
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

const deliveries = ["Toyota Axio", "Mazda Demio", "Honda Fit", "Nissan Note"];

export const printLayout = {
	Report() {
		return (
			<PrintLayout
				title="Delivery report"
				className="w-full"
				actions={<Button size="sm">Share report</Button>}
				header={<p className="text-ui text-muted-foreground">Car Imports, January 2027</p>}
				footer={<p className="text-xs text-muted-foreground">Prepared by Amara Chen</p>}
			>
				<h3 className="text-lg font-semibold tracking-tight">Cars delivered</h3>
				<ul className="mt-3 divide-y border-y text-ui">
					{deliveries.map((car) => (
						<li key={car} className="py-2.5">
							{car}
						</li>
					))}
				</ul>
				<PrintBreak />
				<PrintGroup>
					<h3 className="text-lg font-semibold tracking-tight">Notes</h3>
					<p className="mt-2">All four cars were delivered on time.</p>
				</PrintGroup>
			</PrintLayout>
		);
	},
};
