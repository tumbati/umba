import {
	Badge,
	Board,
	type BoardItem,
	Button,
	Card,
	Conversation,
	DescriptionList,
	DocumentViewer,
	Gallery,
	type Message,
	type ScheduledEvent,
	Scheduler,
	toast,
} from "@tumbati/umba-ui";
import { Plus } from "lucide-react";
import { useState } from "react";

export const photos = [
	{ src: "/samples/axio-side.svg", alt: "The left side of a silver car", caption: "Left side, taken in Yokohama" },
	{ src: "/samples/axio-front.svg", alt: "The front of a silver car", caption: "Front, with new headlamps" },
	{ src: "/samples/axio-back.svg", alt: "The back of a silver car", caption: "Back, with no dents" },
	{ src: "/samples/axio-port.svg", alt: "A silver car at the port", caption: "Waiting at the port" },
	{ src: "/samples/axio-dusk.svg", alt: "A silver car at dusk", caption: "On the road at dusk" },
	{ src: "/samples/axio-night.svg", alt: "A silver car at night with its lamps on", caption: "Headlamp test at night" },
];

export const stages = [
	{ id: "bought", label: "Bought" },
	{ id: "sea", label: "At sea", tone: "info" },
	{ id: "port", label: "At port", tone: "warning" },
	{ id: "cleared", label: "Cleared", tone: "success" },
] as const;

export const firstMessages: Message[] = [
	{ id: "1", from: { name: "Grace Mbewe" }, body: "Good morning. Has my car left the port yet?", time: "08:12", day: "Yesterday" },
	{ id: "2", from: { name: "Amara Chen" }, mine: true, body: "Not yet. Customs is checking the documents.", time: "08:20", day: "Yesterday" },
	{
		id: "3",
		from: { name: "Amara Chen" },
		mine: true,
		body: "It cleared this morning. Here is the release note.",
		time: "09:41",
		day: "Today",
		attachments: [{ name: "invoice.pdf", detail: "25 KB", render: <a href="/samples/invoice.pdf" target="_blank" rel="noreferrer" /> }],
	},
	{ id: "4", from: { name: "Grace Mbewe" }, body: "Thank you!", day: "Today" },
	{ id: "5", from: { name: "Grace Mbewe" }, body: "When can I collect it?", time: "09:44", day: "Today" },
];

export const arrivals: ScheduledEvent[] = [
	{ id: "1", title: "Morning Lily arrives", start: "2027-01-06T07:00", detail: "Dar es Salaam", tone: "info" },
	{ id: "2", title: "Axio inspection", start: "2027-01-12T10:00", detail: "Bay 4", tone: "warning" },
	{ id: "3", title: "Duty due", start: "2027-01-18", detail: "Three cars", tone: "danger" },
	{ id: "4", title: "Collect the Axio", start: "2027-01-18T09:00", detail: "Grace Mbewe", tone: "success" },
	{ id: "5", title: "Collect the Demio", start: "2027-01-18T11:30", detail: "Thoko Phiri", tone: "success" },
	{ id: "6", title: "Call the agent", start: "2027-01-18T14:00", detail: "Border release" },
	{ id: "7", title: "Trucks to Lilongwe", start: "2027-01-20", end: "2027-01-22", detail: "Six cars", tone: "info" },
	{ id: "8", title: "Pacific Star arrives", start: "2027-01-27T06:30", detail: "Beira", tone: "info" },
];

interface StagedCar extends BoardItem {
	buyer: string;
	cost: string;
}

const stagedCars: StagedCar[] = [
	{ id: "2041", column: "bought", name: "Toyota Axio", buyer: "Grace Mbewe", cost: "MWK 12,800,000" },
	{ id: "2042", column: "bought", name: "Mazda Demio", buyer: "Thoko Phiri", cost: "MWK 15,200,000" },
	{ id: "2043", column: "sea", name: "Honda Fit", buyer: "Amara Chen", cost: "MWK 17,600,000" },
	{ id: "2044", column: "port", name: "Nissan Note", buyer: "Chikondi Banda", cost: "MWK 20,000,000" },
	{ id: "2045", column: "port", name: "Suzuki Swift", buyer: "Grace Mbewe", cost: "MWK 15,800,000" },
];

export const gallery = {
	Default() {
		return <Gallery label="Photos of the Toyota Axio" images={photos} className="max-w-xl" />;
	},
	Shape() {
		return <Gallery label="Wide photos" aspect="21 / 9" images={photos.slice(3)} />;
	},
	Empty() {
		return <Gallery label="Photos of the Honda Fit" images={[]} className="max-w-xl" />;
	},
};

export const documentViewer = {
	Picture() {
		return (
			<DocumentViewer
				src="/samples/bill-of-lading.png"
				name="bill-of-lading.png"
				className="h-140 max-lg:h-auto"
				details={
					<DescriptionList
						className="[&>div]:grid-cols-1"
						items={[
							{ label: "Status", value: <Badge dot tone="success">Approved</Badge> },
							{ label: "Vessel", value: "Morning Lily" },
							{ label: "Added by", value: "Amara Chen" },
						]}
					/>
				}
			/>
		);
	},
	Pdf() {
		return <DocumentViewer src="/samples/invoice.pdf" name="invoice.pdf" className="h-140" />;
	},
	Other() {
		return <DocumentViewer src="/samples/invoice.pdf" name="customs.xlsx" />;
	},
};

export const scheduler = {
	Month() {
		return (
			<Scheduler
				label="Arrivals and collections"
				events={arrivals}
				defaultDate="2027-01-18"
				onEventSelect={({ title }) => toast(title)}
				actions={
					<Button size="sm" variant="primary">
						<Plus aria-hidden="true" />
						Add event
					</Button>
				}
			/>
		);
	},
	Week() {
		return <Scheduler label="This week" events={arrivals} defaultView="week" defaultDate="2027-01-18" />;
	},
};

export const board = {
	Default() {
		const [cars, setCars] = useState(stagedCars);

		return (
			<Board
				label="Cars by stage"
				columns={stages}
				items={cars}
				onItemsChange={setCars}
				renderItem={({ id, name, buyer, cost }) => (
					<div className="grid gap-0.5 pr-7">
						<p className="font-medium">{name}</p>
						<p className="text-muted-foreground">{buyer}</p>
						<p className="mt-2 flex justify-between text-xs text-muted-foreground tabular-nums">
							<span>TMB-{id}</span>
							<span>{cost}</span>
						</p>
					</div>
				)}
			/>
		);
	},
};

export const conversation = {
	Default() {
		const [messages, setMessages] = useState(firstMessages);

		return (
			<Card flush title="Grace Mbewe" description="Buyer of the Toyota Axio" className="w-full max-w-xl">
				<Conversation
					attachments
					accept={["image/*", ".pdf"]}
					className="h-112"
					label="Messages with Grace Mbewe"
					messages={messages}
					onSend={({ text, files }) =>
						setMessages([
							...messages,
							{
								id: String(messages.length + 1),
								from: { name: "Amara Chen" },
								mine: true,
								body: text,
								time: "Just now",
								day: "Today",
								attachments: files.map(({ name }) => ({ name })),
							},
						])
					}
				/>
			</Card>
		);
	},
	Failed() {
		return (
			<Card flush className="w-full max-w-xl">
				<Conversation
					label="Messages with Grace Mbewe"
					onRetry={() => toast("Resending message")}
					messages={[
						{ id: "1", from: { name: "Grace Mbewe" }, body: "Is there a spare key?", time: "10:02" },
						{ id: "2", from: { name: "Amara Chen" }, mine: true, body: "Yes, there are two.", status: "failed" },
						{ id: "3", from: { name: "Amara Chen" }, mine: true, body: "I will bring both.", status: "sending" },
					]}
				/>
			</Card>
		);
	},
};
