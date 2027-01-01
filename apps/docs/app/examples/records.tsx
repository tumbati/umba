import {
	Button,
	Card,
	ChangeHistory,
	type LineItem,
	LineItems,
	PermissionTable,
	PrintBreak,
	PrintGroup,
	PrintLayout,
	type TreeItem,
	TreeView,
} from "@tumbati/umba-ui";

import { FileText, Folder } from "lucide-react";
import { useState } from "react";
export const invoiceItems: LineItem[] = [
	{ id: "car", description: "Toyota Axio, 2019", quantity: 1, price: 9_000_000 },
	{ id: "freight", description: "Freight, Yokohama to Dar es Salaam", quantity: 1, price: 2_500_000 },
	{ id: "storage", description: "Port storage, per day", quantity: 3, price: 75_000 },
];

export const lineItems = {
	Default() {
		return <LineItems label="Invoice items" name="items" currency="MWK" decimals={0} defaultValue={invoiceItems} className="w-full" />;
	},
	WithTax() {
		return (
			<LineItems
				label="Items with tax"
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
		return <LineItems label="New items" currency="MWK" decimals={0} className="w-full" />;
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

export const permissionTable = {
	Default() {
		return (
			<PermissionTable
				name="permissions"
				className="w-full"
				roles={[
					{ id: "viewer", label: "Viewer" },
					{ id: "editor", label: "Editor" },
					{ id: "owner", label: "Owner", locked: true },
				]}
				actions={[
					{ id: "view", label: "View" },
					{ id: "edit", label: "Edit", requires: ["view"] },
					{ id: "delete", label: "Delete", requires: ["edit"] },
				]}
				resources={[
					{ id: "cars", label: "Cars", description: "Details, photos and costs" },
					{ id: "documents", label: "Documents", description: "Invoices and bills of lading" },
					{ id: "reports", label: "Reports", actions: ["view"] },
				]}
				defaultValue={{
					viewer: ["cars:view", "reports:view"],
					editor: ["cars:view", "cars:edit", "documents:view", "documents:edit", "reports:view"],
					owner: [
						"cars:view",
						"cars:edit",
						"cars:delete",
						"documents:view",
						"documents:edit",
						"documents:delete",
						"reports:view",
					],
				}}
			/>
		);
	},
};

export const changeHistory = {
	Default() {
		return (
			<ChangeHistory
				className="w-full max-w-2xl"
				entries={[
					{
						id: "3",
						person: { name: "Amara Chen" },
						action: "updated the shipment",
						time: "09:41",
						day: "Today",
						changes: [
							{ field: "Status", from: "At port", to: "Cleared" },
							{ field: "Collection date", to: "18 January 2027" },
						],
					},
					{
						id: "2",
						person: { name: "Chikondi Banda" },
						action: "updated the car",
						time: "16:05",
						day: "Yesterday",
						changes: [
							{ field: "Price", from: "MWK 9,400,000", to: "MWK 9,000,000" },
							{ field: "Mileage", from: "42,800 km", to: "48,200 km" },
							{ field: "Colour", from: "Grey", to: "Silver" },
							{ field: "Keys", from: "1 key", to: "2 keys" },
							{ field: "Notes", from: "Check the spare wheel" },
							{ field: "Port", from: "Beira", to: "Dar es Salaam" },
						],
					},
					{ id: "1", person: { name: "Thoko Phiri" }, action: "added the car", time: "11:20", day: "Yesterday" },
				]}
			/>
		);
	},
	Empty() {
		return <ChangeHistory entries={[]} />;
	},
};

const folders: TreeItem[] = [
	{
		id: "cars",
		label: "Cars",
		icon: <Folder />,
		detail: 3,
		items: [
			{
				id: "axio",
				label: "Toyota Axio",
				icon: <Folder />,
				detail: 2,
				items: [
					{ id: "axio-invoice", label: "invoice.pdf", icon: <FileText /> },
					{ id: "axio-lading", label: "bill-of-lading.png", icon: <FileText /> },
				],
			},
			{ id: "demio", label: "Mazda Demio", icon: <Folder />, detail: 0, items: [] },
			{ id: "prices", label: "price-list.xlsx", icon: <FileText /> },
		],
	},
	{ id: "contracts", label: "Contracts", icon: <Folder />, detail: 1, items: [{ id: "agent", label: "agent.pdf", icon: <FileText /> }] },
	{ id: "readme", label: "contacts.csv", icon: <FileText /> },
];

export const treeView = {
	Default() {
		const [selected, setSelected] = useState("axio-invoice");

		return (
			<Card title="Files" className="w-full max-w-sm">
				<TreeView
					label="Files"
					items={folders}
					defaultExpanded={["cars", "axio"]}
					selected={selected}
					onSelect={({ id }) => setSelected(id)}
				/>
			</Card>
		);
	},
};
