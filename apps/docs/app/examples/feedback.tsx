import {
	Accordion,
	Alert,
	AppShell,
	Badge,
	Banner,
	Breadcrumbs,
	Button,
	Card,
	Code,
	CodeBlock,
	EmptyState,
	Kbd,
	LinkTabs,
	Meter,
	type Notification,
	Notifications,
	PageHeader,
	Pagination,
	Progress,
	Separator,
	Skeleton,
	SkeletonText,
	Spinner,
	Steps,
	Tabs,
	ThemeControls,
	ThemePicker,
	ThemeSwitch,
	Typeset,
} from "@tumbati/umba-ui";
import { Car, CreditCard, FileText, House, Inbox, Settings } from "lucide-react";
import { useState } from "react";

export const alert = {
	Tones() {
		return (
			<div className="grid w-full gap-3">
				<Alert title="Rate change on Monday">Existing estimates will keep the current rate.</Alert>
				<Alert tone="success">Your details have been saved.</Alert>
				<Alert tone="warning" title="Your licence expires soon" action={<Button size="sm">Renew licence</Button>}>
					The licence expires on 31 January.
				</Alert>
				<Alert tone="danger" title="Payment declined">
					Check the card details and try again.
				</Alert>
			</div>
		);
	},
};

export const emptyState = {
	Default() {
		return (
			<Card flush className="w-full">
				<EmptyState
					icon={<Inbox aria-hidden="true" />}
					title="No cars found"
					description="Add a car to calculate its import cost."
					action={<Button variant="primary">Add a car</Button>}
				/>
			</Card>
		);
	},
};

export const progress = {
	Progress() {
		return (
			<div className="grid w-full max-w-sm gap-6">
				<Progress label="Uploading" value={64} />
				<Progress label="Calculating duty" value={null} />
			</div>
		);
	},
	Meter() {
		return <Meter label="Storage used" value={86} tone="warning" className="w-full max-w-sm" />;
	},
};

export const spinner = {
	Default() {
		return <Spinner label="Loading records" />;
	},
	Sizes() {
		return (
			<div className="flex items-center gap-6">
				<Spinner label="Loading the total" className="size-3.5" />
				<Spinner label="Loading the card" className="size-5" />
				<Spinner label="Loading the page" className="size-8 text-muted-foreground" />
			</div>
		);
	},
	WithText() {
		return (
			<p role="status" className="flex items-center gap-2 text-sm text-muted-foreground">
				<Spinner />
				Calculating duty
			</p>
		);
	},
};

export const skeleton = {
	Default() {
		return (
			<div className="flex w-full max-w-sm gap-3">
				<Skeleton className="size-10 shrink-0 rounded-full" />
				<div className="flex-1">
					<SkeletonText />
				</div>
			</div>
		);
	},
	Text() {
		return (
			<div className="w-full max-w-sm">
				<SkeletonText lines={4} label="Loading the description" />
			</div>
		);
	},
	Card() {
		return (
			<Card className="w-full max-w-sm">
				<div className="grid gap-4">
					<Skeleton className="h-32" />
					<SkeletonText lines={2} label="Loading the car" />
				</div>
			</Card>
		);
	},
};

export const tabs = {
	Panels() {
		return (
			<Tabs
				className="w-full"
				tabs={[
					{ value: "overview", label: "Overview", content: <p className="text-sm">The cost, route and dates of the shipment.</p> },
					{ value: "documents", label: "Documents", count: 4, content: <p className="text-sm">Four documents are attached.</p> },
					{ value: "history", label: "History", content: <p className="text-sm">Changes made to this record.</p> },
				]}
			/>
		);
	},
	Links() {
		return (
			<LinkTabs
				label="Account"
				className="w-full"
				tabs={[
					{ label: "Profile", active: true, render: <a href="#profile" /> },
					{ label: "Security", active: false, render: <a href="#security" /> },
				]}
			/>
		);
	},
};

export const accordion = {
	Default() {
		return (
			<Accordion
				className="w-full"
				defaultOpen={["duty"]}
				items={[
					{ value: "duty", title: "When is duty paid?", content: "Duty is paid when the car reaches the border." },
					{ value: "docs", title: "Which documents are required?", content: "The bill of lading, the invoice and a tax number are required." },
				]}
			/>
		);
	},
};

export const breadcrumbs = {
	Default() {
		return (
			<Breadcrumbs items={[{ label: "Cars", render: <a href="#cars" /> }, { label: "Toyota", render: <a href="#toyota" /> }, { label: "Axio" }]} />
		);
	},
};

export const pageHeader = {
	Default() {
		return (
			<PageHeader
				className="w-full"
				breadcrumbs={[{ label: "Cars", render: <a href="#cars" /> }, { label: "Toyota Axio" }]}
				title="Toyota Axio"
				badge={<Badge dot tone="success">Cleared</Badge>}
				description="Imported from Japan through Dar es Salaam."
				actions={
					<>
						<Button>Share record</Button>
						<Button variant="primary">Edit record</Button>
					</>
				}
			/>
		);
	},
};

export const steps = {
	Default() {
		const [current, setCurrent] = useState(1);

		return (
			<Steps
				className="w-full"
				label="Import progress"
				current={current}
				onSelect={setCurrent}
				steps={[
					{ label: "Purchase", description: "Paid in full" },
					{ label: "Shipping", description: "Arrives in 12 days" },
					{ label: "Clearing", description: "Not started" },
				]}
			/>
		);
	},
};

export const pagination = {
	Default() {
		const [page, setPage] = useState(2);
		const [size, setSize] = useState(25);

		return <Pagination page={page} pageSize={size} total={312} onPageChange={setPage} onPageSizeChange={setSize} />;
	},
};

export const appShell = {
	Default() {
		return (
			<div className="h-120 w-full overflow-auto rounded-xl shadow-raised">
				<AppShell
					embedded
					className="min-h-full"
					brand={<span className="text-sm font-semibold tracking-tight">Car Imports</span>}
					nav={[
						{
							items: [
								{ label: "Home", icon: <House aria-hidden="true" />, render: <a href="#home" />, active: true },
								{ label: "Cars", icon: <Car aria-hidden="true" />, render: <a href="#cars" />, badge: <Badge>12</Badge> },
								{ label: "Documents", icon: <FileText aria-hidden="true" />, render: <a href="#documents" /> },
							],
						},
						{ label: "Workspace", items: [{ label: "Settings", icon: <Settings aria-hidden="true" />, render: <a href="#settings" /> }] },
					]}
					header={<Breadcrumbs items={[{ label: "Home" }]} />}
				>
					<PageHeader title="Home" description="Two cars arrived at the port today." />
				</AppShell>
			</div>
		);
	},
};

export const kbd = {
	Default() {
		return <Kbd>Esc</Kbd>;
	},
	Shortcut() {
		return (
			<span className="flex items-center gap-1">
				<Kbd>Ctrl</Kbd>
				<Kbd>Shift</Kbd>
				<Kbd>P</Kbd>
			</span>
		);
	},
	InText() {
		return (
			<p className="text-sm">
				Press <Kbd>Ctrl</Kbd> <Kbd>K</Kbd> to search, or <Kbd>Esc</Kbd> to close.
			</p>
		);
	},
};

export const code = {
	Default() {
		return (
			<p className="text-sm">
				Run <Code>pnpm dev</Code> to start the site.
			</p>
		);
	},
	Block() {
		return <CodeBlock title="Terminal" className="w-full" code="pnpm add @tumbati/umba-ui" />;
	},
	WithoutTitle() {
		return <CodeBlock className="w-full" code={'import { Button } from "@tumbati/umba-ui";\n\n<Button variant="primary">Save</Button>'} />;
	},
};

export const separator = {
	Default() {
		return <Separator className="max-w-sm" />;
	},
	Label() {
		return <Separator label="or" className="w-full max-w-sm" />;
	},
	Vertical() {
		return (
			<div className="flex h-5 items-center gap-4 text-sm">
				<span>Cars</span>
				<Separator orientation="vertical" />
				<span>Documents</span>
				<Separator orientation="vertical" />
				<span>Payments</span>
			</div>
		);
	},
};

export const theme = {
	Switch() {
		return <ThemeSwitch size="md" />;
	},
	Picker() {
		return <ThemePicker />;
	},
	Controls() {
		return <ThemeControls className="w-full max-w-sm" />;
	},
	SingleComponent() {
		return (
			<>
				<Button variant="primary" data-primary="accent" data-accent="violet">
					Save changes
				</Button>
				<Button variant="primary" data-primary="accent" data-accent="amber" data-shade="400">
					Add to favourites
				</Button>
				<Button variant="primary" data-primary="accent" data-accent="rose" data-radius="full">
					Book a delivery
				</Button>
			</>
		);
	},
};

const report = `
	<h2>Customs clearance</h2>
	<p>A car can leave the port after the <strong>duty</strong> has been paid.</p>
	<ol><li>Submit the bill of lading.</li><li>Pay the duty.</li><li>Collect the release note.</li></ol>
	<blockquote>Storage charges apply from the fifth day.</blockquote>
`;

export const typeset = {
	Rendered() {
		return <Typeset className="w-full max-w-lg" dangerouslySetInnerHTML={{ __html: report }} />;
	},
	Sizes() {
		return (
			<div className="grid w-full gap-8 sm:grid-cols-3">
				{(["sm", "md", "lg"] as const).map((size) => (
					<Typeset key={size} size={size}>
						<h3>Size {size}</h3>
						<p>Headings, lists and spacing scale with the text size.</p>
					</Typeset>
				))}
			</div>
		);
	},
};

export const banner = {
	Tones() {
		return (
			<div className="grid w-full overflow-hidden rounded-xl shadow-raised">
				<Banner>The new rates start on Monday.</Banner>
				<Banner tone="warning" title="Payment overdue" action={<Button size="sm">Pay now</Button>}>
					New shipments are on hold until payment is received.
				</Banner>
				<Banner tone="danger" title="No internet connection">
					Changes will be saved when the connection is restored.
				</Banner>
			</div>
		);
	},
	Dismissible() {
		return (
			<Banner dismissible tone="success" className="rounded-xl border-b-0">
				Your account has been activated.
			</Banner>
		);
	},
};

export const sampleNotifications: Notification[] = [
	{ id: "1", icon: <Car aria-hidden="true" />, title: "Your Toyota Axio cleared customs", description: "It can be collected from Monday.", time: "5 minutes ago", unread: true },
	{ id: "2", icon: <CreditCard aria-hidden="true" />, title: "Duty is due on 18 January", description: "The amount due is MWK 5,400,000.", time: "2 hours ago", unread: true },
	{ id: "3", icon: <FileText aria-hidden="true" />, title: "The invoice was approved", time: "Yesterday" },
];

export const notifications = {
	Default() {
		const [items, setItems] = useState(sampleNotifications);
		const read = (id?: string) =>
			setItems(items.map((item) => (id === undefined || item.id === id ? { ...item, unread: false } : item)));

		return (
			<Notifications
				items={items}
				onSelect={({ id }) => read(id)}
				onReadAll={() => read()}
				footer={<a href="#all">View all notifications</a>}
			/>
		);
	},
	Empty() {
		return <Notifications items={[]} />;
	},
};
