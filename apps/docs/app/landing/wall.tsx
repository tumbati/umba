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
	DatePicker,
	DescriptionList,
	Donut,
	EmptyState,
	Field,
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
	Textarea,
	toast,
} from "@tumbati/umba-ui";
import { ArrowUp, Bell, Car, ChevronDown, CreditCard, FileText, House, Paperclip, Plus, Settings, Ship, Users } from "lucide-react";
import { type ComponentType, useState } from "react";
import { timeline } from "../examples/data";

const dollars = (value: number) =>
	value.toLocaleString("en", { style: "currency", currency: "USD", maximumFractionDigits: 0 });

function Controls() {
	const [view, setView] = useState("week");

	return (
		<Card>
			<div className="grid gap-4">
				<div className="flex flex-wrap items-center gap-2">
					<Button variant="primary">
						<Plus aria-hidden="true" />
						New car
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
					<IconButton label="More ways to share" variant="secondary">
						<ChevronDown aria-hidden="true" />
					</IconButton>
				</ButtonGroup>
			</div>
		</Card>
	);
}

function Balance() {
	return (
		<Card title="Ready to pay out" actions={<Badge tone="warning">Pending</Badge>}>
			<p className="text-4xl font-semibold tracking-[-0.05em]">$12,480</p>
			<Sparkline label="Balance over the year" values={[4, 6, 5, 8, 9, 8, 12, 14, 13, 17]} className="my-4" />
			<DescriptionList
				items={[
					{ label: "Sales", value: "$13,120" },
					{ label: "Fees", value: "$640" },
					{ label: "Paid on", value: "4 January" },
				]}
			/>
			<Button variant="primary" className="mt-4 w-full">
				Send to the bank
			</Button>
		</Card>
	);
}

function NewShipment() {
	return (
		<Card title="New shipment" description="Tell us what is coming and when.">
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
					<NumberInput currency="USD" decimals={0} defaultValue={1450} />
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
		<Card title="People" description="Who can see this project." actions={<Button size="sm">Invite</Button>}>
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
				<Switch defaultChecked label="Arrivals" description="When a car reaches the port." />
				<Switch defaultChecked label="Payments" description="When duty or freight is paid." />
				<Switch label="Weekly summary" description="Every Monday morning." />
			</div>
		</Card>
	);
}

function Cost() {
	return (
		<Card title="Cost of a car" footer="Rates checked this morning">
			<p className="mb-4 text-2xl font-semibold tracking-[-0.04em]">$9,750</p>
			<ShareBar
				label="Cost of a car"
				format={dollars}
				slices={[
					{ label: "Car", value: 5200 },
					{ label: "Duty", value: 3100 },
					{ label: "Freight", value: 1450 },
				]}
			/>
		</Card>
	);
}

function Verify() {
	return (
		<Card>
			<div className="grid justify-items-center gap-1 py-3 text-center">
				<p className="font-semibold tracking-tight">Check your phone</p>
				<p className="mb-4 text-ui text-muted-foreground">We sent a code to 0991 234 567.</p>
				<OtpInput length={5} aria-label="Verification code" />
				<Button variant="ghost" className="mt-3">
					Send it again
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
					{ value: "home", label: "To my home", description: "Arrives in two days." },
					{ value: "yard", label: "To the yard", description: "Collect it yourself." },
				]}
			/>
		</Card>
	);
}

function Uploads() {
	return (
		<Card title="Documents" description="Two of three are ready.">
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
	return (
		<Card title="Message the buyer">
			<div className="grid gap-3">
				<div className="flex gap-2.5">
					<Avatar size="sm" name="Grace Mbewe" />
					<p className="rounded-lg rounded-tl-none bg-muted px-3 py-2 text-ui">Has my car left the port yet?</p>
				</div>
				<Textarea aria-label="Reply" defaultValue="Yes, it cleared this morning. The driver leaves at noon." />
				<div className="flex justify-between">
					<IconButton label="Attach a file">
						<Paperclip aria-hidden="true" />
					</IconButton>
					<IconButton label="Send" variant="primary" onClick={() => toast.success("Message sent")}>
						<ArrowUp aria-hidden="true" />
					</IconButton>
				</div>
			</div>
		</Card>
	);
}

function Deposit() {
	return (
		<Card title="Deposit" footer="You can change this until the car ships.">
			<div className="grid gap-3">
				<Slider showValue aria-label="Deposit" defaultValue={40} />
				<Alert tone="success">A deposit of 40% holds the price.</Alert>
			</div>
		</Card>
	);
}

function Progressing() {
	return (
		<Card title="TMB-2041" actions={<Button size="sm">Track</Button>}>
			<timeline.Default />
		</Card>
	);
}

function Questions() {
	return (
		<Card title="Help">
			<Accordion
				className="-my-3"
				defaultOpen={["duty"]}
				items={[
					{ value: "duty", title: "When is duty paid?", content: "Once the car reaches the border, before it is released." },
					{ value: "papers", title: "Which papers do I need?", content: "The bill of lading, the invoice and a tax number." },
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
				description="Save a car to compare its full cost later."
				action={<Button size="sm">Find a car</Button>}
			/>
		</Card>
	);
}

const screens: Record<string, ComponentType> = {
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
