import {
	Accordion,
	Alert,
	AppShell,
	Badge,
	Breadcrumbs,
	Button,
	Card,
	Code,
	CodeBlock,
	EmptyState,
	Kbd,
	LinkTabs,
	Meter,
	PageHeader,
	Pagination,
	Progress,
	Separator,
	Skeleton,
	SkeletonText,
	Spinner,
	Steps,
	Tabs,
	ThemeSwitch,
	Typeset,
} from "@tumbati/umba-ui";
import { Car, FileText, House, Inbox, Settings } from "lucide-react";
import { useState } from "react";

export const alert = {
	Tones() {
		return (
			<div className="grid w-full gap-3">
				<Alert title="Rates change on Monday">Estimates made before then keep the old rate.</Alert>
				<Alert tone="success">Your details were saved.</Alert>
				<Alert tone="warning" title="Your licence ends soon" action={<Button size="sm">Renew</Button>}>
					It covers imports until 31 January.
				</Alert>
				<Alert tone="danger" title="The payment was refused">
					Check the card number and try again.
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
					title="No cars yet"
					description="Add the first one to see what it costs to bring home."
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
				<Progress label="Working out the duty" value={null} />
			</div>
		);
	},
	Meter() {
		return <Meter label="Storage used" value={86} tone="warning" className="w-full max-w-sm" />;
	},
	Spinner() {
		return <Spinner label="Loading" />;
	},
	Skeleton() {
		return (
			<div className="flex w-full max-w-sm gap-3">
				<Skeleton className="size-10 shrink-0 rounded-full" />
				<div className="flex-1">
					<SkeletonText />
				</div>
			</div>
		);
	},
};

export const tabs = {
	Panels() {
		return (
			<Tabs
				className="w-full"
				tabs={[
					{ value: "overview", label: "Overview", content: <p className="text-sm">The cost, the route and the dates.</p> },
					{ value: "documents", label: "Documents", count: 4, content: <p className="text-sm">Four documents are attached.</p> },
					{ value: "history", label: "History", content: <p className="text-sm">Every change made to this car.</p> },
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
					{ value: "duty", title: "When is duty paid?", content: "It is paid once the car reaches the border." },
					{ value: "docs", title: "Which documents are needed?", content: "The bill of lading, the invoice and a tax number." },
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
						<Button>Share</Button>
						<Button variant="primary">Edit</Button>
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
					<PageHeader title="Good morning" description="Two cars reached the port overnight." />
				</AppShell>
			</div>
		);
	},
};

export const typography = {
	Keys() {
		return (
			<p className="text-sm">
				Press <Kbd>Ctrl</Kbd> <Kbd>K</Kbd> to search, or run <Code>pnpm dev</Code>.
			</p>
		);
	},
	CodeBlock() {
		return <CodeBlock title="Terminal" className="w-full" code="pnpm add @tumbati/umba-ui" />;
	},
	Separator() {
		return (
			<div className="grid w-full max-w-sm gap-6">
				<Separator />
				<Separator label="or" />
			</div>
		);
	},
};

export const theme = {
	Switch() {
		return <ThemeSwitch size="md" />;
	},
};

const report = `
	<h2>Clearing a car</h2>
	<p>A car leaves the port once the duty is paid. Most clear in <strong>three working days</strong>.</p>
	<ol><li>Send the bill of lading.</li><li>Pay the duty.</li><li>Collect the release note.</li></ol>
	<blockquote>Storage is charged from the fifth day.</blockquote>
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
						<p>Headings, lists and spacing all follow this one size.</p>
					</Typeset>
				))}
			</div>
		);
	},
};
