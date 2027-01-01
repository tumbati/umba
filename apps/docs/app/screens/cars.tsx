import {
	Badge,
	Banner,
	Board,
	Button,
	type Column,
	DataTable,
	PageHeader,
	SearchInput,
	SegmentedControl,
	toast,
} from "@tumbati/umba-ui";
import { Columns3, List, Plus } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router";
import { stages } from "../examples/work";
import { Frame } from "./frame";

type Stage = (typeof stages)[number]["id"];

interface Car {
	id: string;
	name: string;
	column: Stage;
	photo: string;
	buyer: string;
	cost: number;
}

const firstCars: Car[] = [
	{ id: "2041", name: "Toyota Axio", column: "cleared", photo: "axio-side", buyer: "Grace Mbewe", cost: 16_900_000 },
	{ id: "2042", name: "Mazda Demio", column: "port", photo: "demio", buyer: "Thoko Phiri", cost: 15_200_000 },
	{ id: "2043", name: "Honda Fit", column: "sea", photo: "fit", buyer: "Chikondi Banda", cost: 17_600_000 },
	{ id: "2044", name: "Subaru Forester", column: "sea", photo: "forester", buyer: "Amara Chen", cost: 24_800_000 },
	{ id: "2045", name: "Nissan Note", column: "bought", photo: "note", buyer: "Grace Mbewe", cost: 20_000_000 },
	{ id: "2046", name: "Suzuki Swift", column: "bought", photo: "swift", buyer: "Thoko Phiri", cost: 15_800_000 },
];

const stageOf = (id: string) => stages.find((stage) => stage.id === id) ?? stages[0];
const money = (value: number) => value.toLocaleString("en", { style: "currency", currency: "MWK", maximumFractionDigits: 0 });
const photoOf = ({ photo }: Car) => `/samples/${photo}.svg`;

const columns: Column<Car>[] = [
	{
		key: "name",
		header: "Car",
		sort: true,
		cell: (car) => (
			<span className="flex items-center gap-3 whitespace-nowrap">
				<img src={photoOf(car)} alt="" className="h-9 w-12 max-w-none shrink-0 rounded-md object-cover" />
				{car.name}
			</span>
		),
	},
	{ key: "id", header: "Reference", sort: true, cell: ({ id }) => `TMB-${id}`, className: "text-muted-foreground tabular-nums" },
	{ key: "buyer", header: "Buyer", sort: true, className: "whitespace-nowrap" },
	{
		key: "column",
		header: "Stage",
		cell: ({ column }) => {
			const stage = stageOf(column);
			return (
				<Badge dot tone={"tone" in stage ? stage.tone : "neutral"}>
					{stage.label}
				</Badge>
			);
		},
	},
	{ key: "cost", header: "Cost", sort: true, align: "right", cell: ({ cost }) => money(cost) },
];

export default function Cars() {
	const [cars, setCars] = useState(firstCars);
	const [view, setView] = useState<"table" | "board">("table");
	const [query, setQuery] = useState("");
	const words = query.trim().toLowerCase();
	const found = cars.filter(({ name, buyer, id }) => `${name} ${buyer} tmb-${id}`.toLowerCase().includes(words));

	return (
		<>
			<Banner dismissible tone="warning" title="Duty is due on 18 January">
				Pay by this date to avoid storage charges.
			</Banner>
			<Frame>
				<PageHeader
					title="Cars"
					description="Cars being imported and their current stage."
					actions={
						<>
							<Button render={<Link to="/examples/import" />}>Import cars</Button>
							<Button variant="primary" onClick={() => toast("Adding cars is not available in this example.")}>
								<Plus aria-hidden="true" />
								Add a car
							</Button>
						</>
					}
				/>
				<div className="flex flex-wrap items-center justify-between gap-3">
					<SearchInput placeholder="Search cars" value={query} onValueChange={setQuery} className="max-w-64" />
					<SegmentedControl
						label="View"
						value={view}
						onValueChange={setView}
						options={[
							{ value: "table", label: "Table", icon: <List aria-hidden="true" /> },
							{ value: "board", label: "Board", icon: <Columns3 aria-hidden="true" /> },
						]}
					/>
				</div>
				{view === "table" ? (
					<DataTable
						label="Cars"
						columns={columns}
						rows={found}
						rowKey={({ id }) => id}
						rowName={({ name }) => name}
						rowLink={() => <Link to="/examples/car" />}
						empty="No cars match your search."
					/>
				) : (
					<Board
						label="Cars by stage"
						columns={stages}
						items={found}
						onItemsChange={(next) => setCars([...next, ...cars.filter((car) => !found.includes(car))])}
						empty="No cars"
						renderItem={(car) => (
							<div className="grid gap-2.5">
								<img src={photoOf(car)} alt="" className="aspect-video w-full rounded-md object-cover" />
								<div>
									<p className="font-medium">{car.name}</p>
									<p className="flex justify-between text-muted-foreground tabular-nums">
										{car.buyer}
										<span>{money(car.cost)}</span>
									</p>
								</div>
							</div>
						)}
					/>
				)}
			</Frame>
		</>
	);
}
