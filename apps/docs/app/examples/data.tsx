import {
	Avatar,
	AvatarStack,
	Badge,
	Button,
	Card,
	Chart,
	type Column,
	DataTable,
	DescriptionList,
	Donut,
	EmptyState,
	FilterMenu,
	type FilterValues,
	SearchInput,
	ShareBar,
	Sparkline,
	Stat,
	StatGroup,
	Timeline,
	type Tone,
	toast,
} from "@tumbati/umba-ui";
import { Car, CreditCard, Package, Ship } from "lucide-react";
import { useState } from "react";

interface Shipment {
	id: string;
	car: string;
	buyer: string;
	status: "At sea" | "At port" | "Cleared" | "Held";
	cost: number;
}

const tones: Record<Shipment["status"], Tone> = { "At sea": "info", "At port": "warning", Cleared: "success", Held: "danger" };

const cars = ["Toyota Axio", "Mazda Demio", "Honda Fit", "Nissan Note", "Subaru Forester", "Toyota Hilux", "Suzuki Swift", "Mazda CX-5"];
const buyers = ["Amara Chen", "Chikondi Banda", "Thoko Phiri", "Grace Mbewe"];
const statuses = Object.keys(tones) as Shipment["status"][];

export const shipments: Shipment[] = Array.from({ length: 28 }, (_, index) => ({
	id: `TMB-${2041 + index}`,
	car: cars[index % cars.length] ?? "",
	buyer: buyers[(index * 3) % buyers.length] ?? "",
	status: statuses[(index * 5 + 2) % 4] ?? "Held",
	cost: 12_800_000 + ((index * 2_400_000) % 16_600_000),
}));

const money = (value: number) =>
	value.toLocaleString("en", { style: "currency", currency: "MWK", maximumFractionDigits: 0 });

export const shipmentColumns: Column<Shipment>[] = [
	{ key: "car", header: "Car", sort: true },
	{ key: "id", header: "Reference", sort: true, className: "text-muted-foreground tabular-nums" },
	{
		key: "buyer",
		header: "Buyer",
		sort: true,
		cell: (row) => (
			<span className="flex items-center gap-2 whitespace-nowrap">
				<Avatar size="sm" name={row.buyer} />
				{row.buyer}
			</span>
		),
	},
	{
		key: "status",
		header: "Status",
		sort: true,
		cell: (row) => (
			<Badge dot tone={tones[row.status]}>
				{row.status}
			</Badge>
		),
	},
	{ key: "cost", header: "Cost", sort: true, align: "right", cell: (row) => money(row.cost) },
];

const totalledColumns = shipmentColumns.map((column): Column<Shipment> =>
	column.key === "cost"
		? { ...column, total: (rows) => money(rows.reduce((sum, { cost }) => sum + cost, 0)) }
		: { ...column, alwaysShown: column.key === "car" },
);

export const dataTable = {
	Default() {
		const [query, setQuery] = useState("");
		const [filters, setFilters] = useState<FilterValues>({});
		const [selected, setSelected] = useState<ReadonlySet<string>>(new Set());
		const rows = shipments.filter(
			(row) =>
				row.car.toLowerCase().includes(query.toLowerCase()) &&
				(!filters.status || filters.status.includes(row.status)),
		);

		return (
			<DataTable
				label="Shipments"
				className="w-full"
				columns={shipmentColumns}
				rows={rows}
				rowKey={(row) => row.id}
				rowName={(row) => `${row.car} ${row.id}`}
				rowLink={(row) => <a href={`#${row.id}`} />}
				pageSize={8}
				selected={selected}
				onSelectedChange={setSelected}
				selectionActions={<Button size="sm">Export selected</Button>}
				rowActions={(row) => [
					{ label: "Edit" },
					{
						label: "Delete",
						danger: true,
						confirm: { title: `Delete ${row.car}?`, description: "The shipment will be permanently deleted. The buyer will not be notified." },
						onSelect: () => toast.success(`${row.car} deleted`),
					},
				]}
				toolbar={
					<>
						<SearchInput placeholder="Search cars" value={query} onValueChange={setQuery} className="h-7 max-w-56 rounded-md text-ui" />
						<FilterMenu
							value={filters}
							onValueChange={setFilters}
							filters={[{ name: "status", label: "Status", options: statuses.map((value) => ({ value, label: value })) }]}
						/>
					</>
				}
				empty={<EmptyState icon={<Car />} title="No shipments found" description="Change the search or clear the filters." />}
			/>
		);
	},
	ColumnsAndTotals() {
		return (
			<DataTable
				columnMenu
				label="Costs by car"
				className="w-full"
				maxHeight="22rem"
				defaultHiddenColumns={["id"]}
				columns={totalledColumns}
				rows={shipments.slice(0, 14)}
				rowKey={(row) => row.id}
			/>
		);
	},
	RowDetails() {
		return (
			<DataTable
				label="Shipments with details"
				className="w-full"
				columns={shipmentColumns}
				rows={shipments.slice(0, 4)}
				rowKey={(row) => row.id}
				rowName={(row) => row.car}
				rowDetails={(row) => (
					<DescriptionList
						className="max-w-md"
						items={[
							{ label: "Vessel", value: "Morning Lily" },
							{ label: "Port", value: "Dar es Salaam" },
							{ label: "Buyer", value: row.buyer },
						]}
					/>
				)}
			/>
		);
	},
	Loading() {
		return <DataTable loading label="Shipments" className="w-full" columns={shipmentColumns} rows={[]} pageSize={3} rowKey={(row) => row.id} />;
	},
	Failed() {
		return (
			<DataTable
				label="Shipments"
				className="w-full"
				columns={shipmentColumns}
				rows={[]}
				rowKey={(row) => row.id}
				error={{ message: "Unable to load the shipments. The server did not respond in time.", onRetry: () => toast("Reloading shipments") }}
			/>
		);
	},
};

const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const imported = [12, 15, 11, 18, 22, 19, 26, 24, 31, 28, 34, 38];
const cleared = [10, 13, 12, 14, 20, 18, 21, 25, 26, 27, 30, 33];
const points = months.map((label, index) => ({
	label,
	values: { imported: imported[index] ?? 0, cleared: cleared[index] ?? 0 },
}));
const series = [
	{ key: "imported", label: "Imported" },
	{ key: "cleared", label: "Cleared" },
];

export const charts = {
	Line() {
		return <Chart label="Cars by month" className="w-full" data={points} series={series} />;
	},
	Area() {
		return <Chart type="area" label="Cars imported by month" className="w-full" data={points} series={series.slice(0, 1)} />;
	},
	Bars() {
		return <Chart type="bar" label="Cars by month" className="w-full" data={points} series={series} />;
	},
	StackedBars() {
		return <Chart stacked type="bar" label="Cars by month" className="w-full" data={points} series={series} />;
	},
	Donut() {
		return (
			<Donut
				label="Cars by status"
				className="w-full max-w-md"
				centre={{ value: "124", label: "Cars" }}
				slices={[
					{ label: "Cleared", value: 68 },
					{ label: "At sea", value: 31 },
					{ label: "At port", value: 18 },
					{ label: "Unknown", value: 7, color: "rest" },
				]}
			/>
		);
	},
	ShareBar() {
		return (
			<ShareBar
				label="Cost of a car"
				className="w-full"
				format={money}
				slices={[
					{ label: "Car", value: 9_000_000 },
					{ label: "Duty", value: 5_400_000 },
					{ label: "Freight", value: 2_500_000 },
				]}
			/>
		);
	},
};

export const stat = {
	Group() {
		return (
			<StatGroup className="w-full">
				<Stat label="Cars imported" value="278" change={0.124} icon={<Car aria-hidden="true" />}>
					<Sparkline label="Cars imported each month" values={imported} className="mt-3" />
				</Stat>
				<Stat label="Average cost" value="MWK 17.1m" change={0.031} goodWhen="down" icon={<CreditCard aria-hidden="true" />} note="Compared with last year" />
				<Stat label="Days at port" value="11.2" change={-0.08} goodWhen="down" icon={<Ship aria-hidden="true" />} note="Compared with last year" />
			</StatGroup>
		);
	},
};

export const card = {
	Plain() {
		return (
			<Card className="w-full max-w-sm">
				<p className="text-sm">A card without a title or footer.</p>
			</Card>
		);
	},
	Tray() {
		return (
			<Card
				className="w-full max-w-md"
				title="Billing address"
				description="Printed on receipts."
				actions={<Button size="sm">Edit address</Button>}
				footer="Updated on 12 December 2026"
			>
				<p className="text-sm">
					Area 47, Sector 3
					<br />
					Lilongwe
				</p>
			</Card>
		);
	},
};

export const badge = {
	Tones() {
		return (["neutral", "brand", "success", "warning", "danger", "info"] as const).map((tone) => (
			<Badge key={tone} dot tone={tone}>
				{tone}
			</Badge>
		));
	},
};

export const avatar = {
	Default() {
		return (
			<>
				<Avatar size="sm" name="Amara Chen" />
				<Avatar name="Chikondi Banda" />
				<Avatar size="lg" name="Thoko Phiri" />
				<AvatarStack max={3} people={[...buyers, "Yamikani Zulu"].map((name) => ({ name }))} />
			</>
		);
	},
};

export const descriptionList = {
	Default() {
		return (
			<Card title="Shipment" className="w-full max-w-md">
				<DescriptionList
					items={[
						{ label: "Vessel", value: "Morning Lily" },
						{ label: "Port", value: "Dar es Salaam" },
						{ label: "Bill of lading", value: null },
					]}
				/>
			</Card>
		);
	},
};

export const timeline = {
	Default() {
		return (
			<Timeline
				className="w-full max-w-md"
				entries={[
					{ id: "1", title: "Cleared by customs", meta: "Today at 09:40", tone: "success", icon: <Package aria-hidden="true" /> },
					{ id: "2", title: "Duty paid", meta: "Yesterday at 16:05", body: "Paid by bank transfer.", icon: <CreditCard aria-hidden="true" /> },
					{ id: "3", title: "Arrived at Dar es Salaam", meta: "18 December 2026", icon: <Ship aria-hidden="true" /> },
				]}
			/>
		);
	},
};
