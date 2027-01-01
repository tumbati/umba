import {
	Accordion,
	Alert,
	Avatar,
	Badge,
	Button,
	ButtonGroup,
	Calendar,
	Card,
	Chart,
	Conversation,
	DatePicker,
	DescriptionList,
	Donut,
	EmptyState,
	Field,
	Gallery,
	IconButton,
	Input,
	Meter,
	NumberInput,
	OtpInput,
	Progress,
	RadioGroup,
	SegmentedControl,
	Select,
	ShareBar,
	SideNav,
	Slider,
	Sparkline,
	Switch,
	toast,
} from "@tumbati/umba-ui";
import { Bell, Car, ChevronDown, CreditCard, FileText, House, Plus, Settings, Ship, Users } from "lucide-react";
import { type ComponentType, useState } from "react";
import { timeline } from "../examples/data";
import { firstMessages, photos } from "../examples/work";

const kwacha = (value: number) =>
	value.toLocaleString("en", { style: "currency", currency: "MWK", maximumFractionDigits: 0 });

function Controls() {
	const [view, setView] = useState("week");

	return (
		<Card>
			<div className="grid gap-4">
				<div className="flex flex-wrap items-center gap-2">
					<Button variant="primary">
						<Plus aria-hidden="true" />
						Add a car
					</Button>
					<Button>Export</Button>
					<IconButton label="Notifications" variant="secondary">
						<Bell aria-hidden="true" />
					</IconButton>
				</div>
				<Input aria-label="Reference" placeholder="Search by reference" />
				<SegmentedControl
					label="Period"
					value={view}
					onValueChange={setView}
					options={[
						{ value: "week", label: "Week" },
						{ value: "month", label: "Month" },
						{ value: "year", label: "Year" },
					]}
				/>
				<div className="flex flex-wrap gap-2">
					<Badge dot tone="success">
						Cleared
					</Badge>
					<Badge dot tone="info">
						At sea
					</Badge>
					<Badge dot tone="danger">
						Held
					</Badge>
				</div>
				<ButtonGroup aria-label="Share" className="justify-self-start">
					<Button>Copy link</Button>
					<IconButton label="More sharing options" variant="secondary">
						<ChevronDown aria-hidden="true" />
					</IconButton>
				</ButtonGroup>
			</div>
		</Card>
	);
}

function Balance() {
	return (
		<Card title="Available for payout" actions={<Badge tone="warning">Pending</Badge>}>
			<p className="text-4xl font-semibold tracking-[-0.05em]">MWK 21,640,000</p>
			<Sparkline label="Balance over the year" values={[4, 6, 5, 8, 9, 8, 12, 14, 13, 17]} className="my-4" />
			<DescriptionList
				items={[
					{ label: "Sales", value: "MWK 22,750,000" },
					{ label: "Fees", value: "MWK 1,110,000" },
					{ label: "Paid on", value: "4 January" },
				]}
			/>
			<Button variant="primary" className="mt-4 w-full">
				Transfer to bank account
			</Button>
		</Card>
	);
}

function NewShipment() {
	return (
		<Card title="New shipment" description="Enter the vessel, port and arrival date.">
			<form
				className="grid gap-4"
				onSubmit={(event) => {
					event.preventDefault();
					toast.success("Shipment added");
				}}
			>
				<Field label="Vessel">
					<Input placeholder="Morning Lily" />
				</Field>
				<Field label="Port">
					<Select
						defaultValue="dar"
						options={[
							{ value: "dar", label: "Dar es Salaam" },
							{ value: "beira", label: "Beira" },
							{ value: "nacala", label: "Nacala" },
						]}
					/>
				</Field>
				<Field label="Arrival">
					<DatePicker defaultValue="2027-01-18" />
				</Field>
				<Field label="Freight">
					<NumberInput currency="MWK" decimals={0} defaultValue={2_500_000} />
				</Field>
				<Button type="submit" variant="primary">
					Add shipment
				</Button>
			</form>
		</Card>
	);
}

function Team() {
	const people = [
		{ name: "Amara Chen", role: "owner" },
		{ name: "Chikondi Banda", role: "editor" },
		{ name: "Thoko Phiri", role: "viewer" },
	];

	return (
		<Card title="Project members" actions={<Button size="sm">Invite member</Button>}>
			<ul className="grid gap-3.5">
				{people.map(({ name, role }) => (
					<li key={name} className="flex items-center gap-2.5 text-ui">
						<Avatar name={name} />
						<span className="min-w-0 flex-1 truncate font-medium">{name}</span>
						<Select
							size="sm"
							className="w-auto"
							aria-label={`Role of ${name}`}
							defaultValue={role}
							options={["owner", "editor", "viewer"].map((value) => ({ value, label: value[0]!.toUpperCase() + value.slice(1) }))}
						/>
					</li>
				))}
			</ul>
		</Card>
	);
}

function Status() {
	return (
		<Card title="Cars by status">
			<Donut
				label="Cars by status"
				centre={{ value: "124", label: "Cars" }}
				slices={[
					{ label: "Cleared", value: 68 },
					{ label: "At sea", value: 31 },
					{ label: "At port", value: 25 },
				]}
			/>
		</Card>
	);
}

function Alerts() {
	return (
		<Card title="Notifications">
			<div className="divide-y *:py-3.5 *:first:pt-0 *:last:pb-0">
				<Switch defaultChecked label="Arrivals" description="Sent when a car reaches the port." />
				<Switch defaultChecked label="Payments" description="Sent when duty or freight is paid." />
				<Switch label="Weekly summary" description="Sent every Monday morning." />
			</div>
		</Card>
	);
}

function Cost() {
	return (
		<Card title="Cost of a car" footer="Rates checked this morning">
			<p className="mb-4 text-2xl font-semibold tracking-[-0.04em]">MWK 16,900,000</p>
			<ShareBar
				label="Cost of a car"
				format={kwacha}
				slices={[
					{ label: "Car", value: 9_000_000 },
					{ label: "Duty", value: 5_400_000 },
					{ label: "Freight", value: 2_500_000 },
				]}
			/>
		</Card>
	);
}

function Verify() {
	return (
		<Card>
			<div className="grid justify-items-center gap-1 py-3 text-center">
				<p className="font-semibold tracking-tight">Enter the verification code</p>
				<p className="mb-4 text-ui text-muted-foreground">The code was sent to 0991 234 567.</p>
				<OtpInput length={5} aria-label="Verification code" />
				<Button variant="ghost" className="mt-3">
					Resend code
				</Button>
			</div>
		</Card>
	);
}

function Navigation() {
	return (
		<Card>
			<SideNav
				label="Example"
				sections={[
					{
						items: [
							{ label: "Home", icon: <House aria-hidden="true" />, render: <a href="#screens" /> },
							{ label: "Cars", icon: <Car aria-hidden="true" />, render: <a href="#screens" />, active: true, badge: <Badge>12</Badge> },
							{ label: "Shipments", icon: <Ship aria-hidden="true" />, render: <a href="#screens" /> },
							{ label: "Documents", icon: <FileText aria-hidden="true" />, render: <a href="#screens" /> },
						],
					},
					{
						label: "Workspace",
						items: [
							{ label: "People", icon: <Users aria-hidden="true" />, render: <a href="#screens" /> },
							{ label: "Billing", icon: <CreditCard aria-hidden="true" />, render: <a href="#screens" /> },
							{ label: "Settings", icon: <Settings aria-hidden="true" />, render: <a href="#screens" /> },
						],
					},
				]}
			/>
		</Card>
	);
}

function Plan() {
	return (
		<Card title="Delivery">
			<RadioGroup
				variant="cards"
				defaultValue="home"
				options={[
					{ value: "home", label: "Home delivery", description: "Arrives in two days." },
					{ value: "yard", label: "Yard collection", description: "Collect the car from the yard." },
				]}
			/>
		</Card>
	);
}

function Uploads() {
	return (
		<Card title="Documents" description="Upload progress for each document.">
			<div className="grid gap-4">
				<Progress label="Bill of lading" value={100} tone="success" />
				<Progress label="Invoice" value={64} />
				<Meter label="Storage used" value={86} tone="warning" />
			</div>
		</Card>
	);
}

function Imports() {
	return (
		<Card title="Imports" description="The last six months">
			<Chart
				type="bar"
				label="Cars imported"
				series={[{ key: "cars", label: "Cars" }]}
				data={["Jul", "Aug", "Sep", "Oct", "Nov", "Dec"].map((label, index) => ({
					label,
					values: { cars: [26, 24, 31, 28, 34, 38][index] ?? 0 },
				}))}
			/>
		</Card>
	);
}

function Schedule() {
	const [day, setDay] = useState<Date | undefined>(new Date(2027, 0, 18));

	return (
		<Card>
			<Calendar mode="single" defaultMonth={new Date(2027, 0)} selected={day} onSelect={setDay} className="mx-auto" />
		</Card>
	);
}

function Message() {
	const [messages, setMessages] = useState(firstMessages.slice(-2));

	return (
		<Card flush title="Messages">
			<Conversation
				label="Messages with Grace Mbewe"
				messages={messages}
				onSend={({ text }) =>
					setMessages([...messages, { id: String(messages.length), from: { name: "Amara Chen" }, mine: true, body: text }])
				}
			/>
		</Card>
	);
}

function Photos() {
	return (
		<Card title="Toyota Axio" footer="Silver, 2019, 48,200 km">
			<Gallery label="Photos of the car" images={photos} />
		</Card>
	);
}

function Deposit() {
	return (
		<Card title="Deposit" footer="The deposit can be changed until the car ships.">
			<div className="grid gap-3">
				<Slider showValue aria-label="Deposit" defaultValue={40} />
				<Alert tone="success">A 40% deposit reserves the price.</Alert>
			</div>
		</Card>
	);
}

function Progressing() {
	return (
		<Card title="TMB-2041" actions={<Button size="sm">Track shipment</Button>}>
			<timeline.Default />
		</Card>
	);
}

function Questions() {
	return (
		<Card title="Frequently asked questions">
			<Accordion
				className="-my-3"
				defaultOpen={["duty"]}
				items={[
					{ value: "duty", title: "When is duty paid?", content: "Duty is paid when the car reaches the border, before it is released." },
					{ value: "papers", title: "Which documents are required?", content: "The bill of lading, the invoice and a tax number are required." },
					{ value: "driver", title: "Can I send my own driver?", content: "Yes. Add their name before the car is cleared." },
				]}
			/>
		</Card>
	);
}

function Nothing() {
	return (
		<Card flush>
			<EmptyState
				className="py-9"
				icon={<Car aria-hidden="true" />}
				title="No saved cars"
				description="Save a car to compare its cost later."
				action={<Button size="sm">Browse cars</Button>}
			/>
		</Card>
	);
}

const screens: Record<string, ComponentType> = {
	Photos,
	Controls,
	Navigation,
	Status,
	Uploads,
	Balance,
	Alerts,
	Message,
	NewShipment,
	Verify,
	Cost,
	Plan,
	Team,
	Imports,
	Schedule,
	Deposit,
	Progressing,
	Questions,
	Nothing,
};

export function Wall() {
	return (
		<div className="columns-1 gap-4 sm:columns-2 lg:columns-3 min-[90rem]:columns-4">
			{Object.entries(screens).map(([name, Screen]) => (
				<div key={name} className="mb-4 break-inside-avoid p-px max-sm:nth-[n+8]:hidden">
					<Screen />
				</div>
			))}
		</div>
	);
}
