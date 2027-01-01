import {
	Badge,
	Button,
	Card,
	Conversation,
	DescriptionList,
	DocumentViewer,
	Gallery,
	InlineEdit,
	PageHeader,
	ShareBar,
	Tabs,
	Timeline,
	toast,
} from "@tumbati/umba-ui";
import { useState } from "react";
import { Link } from "react-router";
import { firstMessages, photos } from "../examples/work";
import { Frame } from "./frame";

const money = (value: number) => value.toLocaleString("en", { style: "currency", currency: "MWK", maximumFractionDigits: 0 });

const history = [
	{ id: "cleared", title: "Cleared by customs", meta: "Today at 09:40", tone: "success" as const },
	{ id: "paid", title: "Duty paid", meta: "Yesterday at 16:05", body: "Paid by bank transfer." },
	{ id: "arrived", title: "Arrived at Dar es Salaam", meta: "18 December 2026" },
	{ id: "left", title: "Left Yokohama", meta: "14 November 2026", body: "Shipped on the Morning Lily." },
];

export default function Car() {
	const [details, setDetails] = useState({ plate: "", colour: "Silver", keys: "2 keys" });
	const [messages, setMessages] = useState(firstMessages);
	const editable = (label: string, name: keyof typeof details) => ({
		label,
		value: (
			<InlineEdit
				className="-my-1"
				label={label.toLowerCase()}
				value={details[name]}
				placeholder={`Add ${label.toLowerCase()}`}
				onSave={(value) => setDetails({ ...details, [name]: value })}
			/>
		),
	});

	return (
		<Frame>
			<PageHeader
				breadcrumbs={[{ label: "Cars", render: <Link to="/examples/cars" /> }, { label: "Toyota Axio" }]}
				title="Toyota Axio"
				badge={
					<Badge dot tone="success">
						Cleared
					</Badge>
				}
				description="2019 hybrid, purchased by Grace Mbewe."
				actions={
					<Button variant="primary" render={<Link to="/examples/checkout" />}>
						Arrange delivery
					</Button>
				}
			/>
			<div className="grid min-w-0 grid-cols-1 items-start gap-6 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]">
				<Gallery label="Photos of the Toyota Axio" images={photos} aspect="3 / 2" />
				<div className="grid min-w-0 gap-4">
					<Card title="Total cost" footer="Freight and duty have been paid.">
						<p className="mb-4 text-3xl font-semibold tracking-[-0.045em]">{money(16_900_000)}</p>
						<ShareBar
							label="Total cost"
							format={money}
							slices={[
								{ label: "Car", value: 9_000_000 },
								{ label: "Duty", value: 5_400_000 },
								{ label: "Freight", value: 2_500_000 },
							]}
						/>
					</Card>
					<Card title="Details">
						<DescriptionList
							items={[
								{ label: "Reference", value: "TMB-2041" },
								{ label: "Mileage", value: "48,200 km" },
								editable("Number plate", "plate"),
								editable("Colour", "colour"),
								editable("Keys", "keys"),
							]}
						/>
					</Card>
				</div>
			</div>
			<Tabs
				tabs={[
					{
						value: "documents",
						label: "Documents",
						content: (
							<DocumentViewer
								src="/samples/bill-of-lading.png"
								name="bill-of-lading.png"
								className="h-144 max-lg:h-auto"
								details={
									<div className="grid gap-4">
										<DescriptionList
											className="[&>div]:grid-cols-1"
											items={[
												{ label: "Shipper", value: "Example Motors" },
												{ label: "Vessel", value: "Morning Lily" },
												{ label: "Date added", value: "14 December 2026" },
											]}
										/>
										<Button onClick={() => toast.success("Document approved")}>Approve document</Button>
									</div>
								}
							/>
						),
					},
					{
						value: "messages",
						label: "Messages",
						count: messages.length,
						content: (
							<Card flush>
								<Conversation
									className="h-120"
									label="Messages with Grace Mbewe"
									messages={messages}
									onSend={({ text }) =>
										setMessages([
											...messages,
											{
												id: String(messages.length + 1),
												from: { name: "Amara Chen" },
												mine: true,
												body: text,
												time: "Just now",
												day: "Today",
											},
										])
									}
								/>
							</Card>
						),
					},
					{ value: "history", label: "History", content: <Card><Timeline entries={history} /></Card> },
				]}
			/>
		</Frame>
	);
}
