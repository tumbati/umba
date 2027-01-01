import {
	Badge,
	Button,
	Card,
	DatePicker,
	Field,
	Input,
	type LineItem,
	LineItems,
	lineTotals,
	PageHeader,
	PrintGroup,
	PrintLayout,
	SegmentedControl,
} from "@tumbati/umba-ui";
import { useState } from "react";
import { Link } from "react-router";
import { invoiceItems } from "../examples/records";
import { Frame } from "./frame";

const taxRate = 0.165;
const money = (value: number) => value.toLocaleString("en", { style: "currency", currency: "MWK", maximumFractionDigits: 0 });
const longDate = (value: string) =>
	value ? new Date(`${value}T00:00`).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" }) : "Not set";

export default function Invoice() {
	const [view, setView] = useState<"edit" | "preview">("edit");
	const [buyer, setBuyer] = useState("Grace Mbewe");
	const [due, setDue] = useState("2027-01-18");
	const [items, setItems] = useState<LineItem[]>(invoiceItems);
	const totals = lineTotals(items, { taxRate });

	return (
		<Frame>
			<PageHeader
				breadcrumbs={[{ label: "Toyota Axio", render: <Link to="/examples/car" /> }, { label: "Invoice" }]}
				title="Invoice TMB-2041"
				badge={<Badge tone="warning">Draft</Badge>}
				actions={
					<SegmentedControl
						label="View"
						value={view}
						onValueChange={setView}
						options={[
							{ value: "edit", label: "Edit" },
							{ value: "preview", label: "Preview" },
						]}
					/>
				}
			/>
			{view === "edit" ? (
				<>
					<Card title="Invoice details">
						<div className="grid gap-4 sm:grid-cols-2">
							<Field label="Buyer">
								<Input value={buyer} onValueChange={setBuyer} />
							</Field>
							<Field label="Due date">
								<DatePicker value={due} onValueChange={setDue} />
							</Field>
						</div>
					</Card>
					<LineItems currency="MWK" decimals={0} taxRate={taxRate} taxLabel="VAT" value={items} onValueChange={setItems} />
					<Button variant="primary" className="justify-self-end" onClick={() => setView("preview")}>
						Preview invoice
					</Button>
				</>
			) : (
				<PrintLayout
					title="Invoice TMB-2041"
					header={
						<div className="flex items-start justify-between gap-4">
							<div>
								<p className="text-lg font-semibold tracking-tight">Car Imports</p>
								<p className="text-ui text-muted-foreground">Area 47, Lilongwe</p>
							</div>
							<div className="text-right">
								<p className="font-medium">Invoice</p>
								<p className="text-ui text-muted-foreground tabular-nums">TMB-2041</p>
							</div>
						</div>
					}
					footer={<p className="text-xs text-muted-foreground">Pay by bank transfer and quote TMB-2041 as the reference.</p>}
				>
					<dl className="grid grid-cols-2 gap-4 border-y py-4 text-ui">
						<div>
							<dt className="text-muted-foreground">Billed to</dt>
							<dd className="font-medium">{buyer}</dd>
						</div>
						<div>
							<dt className="text-muted-foreground">Due date</dt>
							<dd className="font-medium">{longDate(due)}</dd>
						</div>
					</dl>
					<table className="mt-6 w-full text-left text-ui">
						<thead className="border-b text-muted-foreground">
							<tr>
								<th className="py-2 font-medium">Description</th>
								<th className="py-2 text-right font-medium">Quantity</th>
								<th className="py-2 text-right font-medium">Amount</th>
							</tr>
						</thead>
						<tbody className="divide-y">
							{items.map((item) => (
								<tr key={item.id} className="break-inside-avoid">
									<td className="py-2.5 pr-3">{item.description}</td>
									<td className="py-2.5 text-right tabular-nums">{item.quantity ?? 0}</td>
									<td className="py-2.5 text-right tabular-nums">{money(lineTotals([item]).total)}</td>
								</tr>
							))}
						</tbody>
					</table>
					<PrintGroup className="mt-4 ml-auto grid max-w-64 gap-1.5 border-t pt-4 text-ui">
						<Line label="Subtotal" amount={totals.subtotal} />
						<Line label="VAT (16.5%)" amount={totals.tax} />
						<Line strong label="Total" amount={totals.total} />
					</PrintGroup>
				</PrintLayout>
			)}
		</Frame>
	);
}

function Line({ label, amount, strong = false }: { label: string; amount: number; strong?: boolean }) {
	return (
		<p className={strong ? "flex justify-between text-sm font-semibold" : "flex justify-between text-muted-foreground"}>
			{label}
			<span className="tabular-nums">{money(amount)}</span>
		</p>
	);
}
