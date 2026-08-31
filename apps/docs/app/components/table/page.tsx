import { Badge, Table, TableBody, TableCaption, TableCell, TableHead, TableHeader, TableRow } from "@tumbati/tola-ui";

import { Demo, DemoSection } from "../demo";

const invoices = [
	{ id: "INV001", status: "Paid", method: "Card", amount: "$250.00" },
	{ id: "INV002", status: "Pending", method: "Bank transfer", amount: "$150.00" },
	{ id: "INV003", status: "Overdue", method: "Card", amount: "$350.00" },
];

const toneByStatus: Record<string, "secondary" | "outline" | "destructive"> = {
	Paid: "secondary",
	Pending: "outline",
	Overdue: "destructive",
};

export default function TablePage() {
	return (
		<Demo title="Table" description="Dense, readable rows with hover states, for real datasets.">
			<DemoSection label="Default" className="rounded-lg border border-border bg-card p-0">
				<Table>
					<TableCaption>A list of recent invoices.</TableCaption>
					<TableHeader>
						<TableRow>
							<TableHead>Invoice</TableHead>
							<TableHead>Status</TableHead>
							<TableHead>Method</TableHead>
							<TableHead className="text-right">Amount</TableHead>
						</TableRow>
					</TableHeader>
					<TableBody>
						{invoices.map((invoice) => (
							<TableRow key={invoice.id}>
								<TableCell className="font-medium">{invoice.id}</TableCell>
								<TableCell>
									<Badge variant={toneByStatus[invoice.status]}>{invoice.status}</Badge>
								</TableCell>
								<TableCell>{invoice.method}</TableCell>
								<TableCell className="text-right">{invoice.amount}</TableCell>
							</TableRow>
						))}
					</TableBody>
				</Table>
			</DemoSection>
		</Demo>
	);
}
