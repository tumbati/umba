import { Badge, Typeset } from "@tumbati/umba-ui";
import type { ReactNode } from "react";
import { Link } from "react-router";
import { DocsPage } from "~/docs-page";
import { guideAt } from "~/lib/pages";
import { metaFor } from "~/lib/site";

const page = guideAt("/docs/changelog");

export const meta = () => metaFor(page);

interface Release {
	id: string;
	title: string;
	date: string;
	label: "New" | "Changed";
	body: ReactNode;
}

const releases: Release[] = [
	{
		id: "colours",
		title: "Every Tailwind CSS colour",
		date: "1 January 2027",
		label: "New",
		body: (
			<ul>
				<li>
					The <Link to="/docs/theming">theme</Link> includes every Tailwind CSS colour and shade, nine sets of greys and five corner
					sizes. They can be set for a page or for a single component.
				</li>
				<li>
					<Link to="/components/theme">ThemePicker</Link> lets users choose and save their own colours.
				</li>
				<li>
					The <Link to="/docs/cli">command line tool</Link> adds a single component to an existing project with one command. It
					imports the theme and installs the required packages.
				</li>
				<li>
					The <Link to="/docs/installation">installation guide</Link> has separate pages for Vite, Next.js, React Router and manual
					installation.
				</li>
				<li>
					Umba has a new <Link to="/docs/foundations">logo</Link>, which can be downloaded for the light and dark themes.
				</li>
				<li>Umba requires Tailwind CSS 4.2 or later.</li>
			</ul>
		),
	},
	{
		id: "records",
		title: "Tools for records and documents",
		date: "31 December 2026",
		label: "New",
		body: (
			<ul>
				<li>
					<Link to="/components/data-table">DataTable</Link> can hide columns, expand rows, add a totals row and keep its header
					in view.
				</li>
				<li>
					<Link to="/components/line-items">LineItems</Link> edits the rows of an invoice or a quotation.
				</li>
				<li>
					<Link to="/components/print-layout">PrintLayout</Link> prepares invoices and reports for paper, as in the{" "}
					<Link to="/examples/invoice">invoice page</Link>.
				</li>
				<li>
					<Link to="/components/import-wizard">ImportWizard</Link> imports records from a CSV file, as in the{" "}
					<Link to="/examples/import">import page</Link>.
				</li>
				<li>
					<Link to="/components/form-wizard">FormWizard</Link> divides a long form into steps.
				</li>
				<li>
					<Link to="/components/signature-pad">SignaturePad</Link> collects a drawn or typed signature.
				</li>
				<li>
					<Link to="/components/qr-codes">QrCode and QrScanner</Link> display and scan QR codes.
				</li>
				<li>
					<Link to="/components/permission-table">PermissionTable</Link> sets the permissions of each role.
				</li>
				<li>
					<Link to="/components/change-history">ChangeHistory</Link> shows who changed a record, and what they changed.
				</li>
				<li>
					<Link to="/components/tree-view">TreeView</Link> displays nested items, such as folders or accounts.
				</li>
				<li>
					<Link to="/components/sortable-list">SortableList</Link> reorders items by dragging or with the arrow keys.
				</li>
				<li>
					<Link to="/components/tag-input">TagInput</Link> accepts several free-text values.
				</li>
				<li>
					<Link to="/components/map-view">MapView</Link> displays places and a route on a map.
				</li>
			</ul>
		),
	},
	{
		id: "work",
		title: "Ten components and five example pages",
		date: "31 December 2026",
		label: "New",
		body: (
			<>
				<ul>
					<li>
						<Link to="/components/gallery">Gallery</Link>, <Link to="/components/document-viewer">DocumentViewer</Link>,{" "}
						<Link to="/components/scheduler">Scheduler</Link>, <Link to="/components/board">Board</Link> and{" "}
						<Link to="/components/conversation">Conversation</Link> display records and workflows.
					</li>
					<li>
						<Link to="/components/time-picker">TimePicker</Link> and <code>DateTimePicker</code> accept times that are typed or selected from a list.
					</li>
					<li>
						<Link to="/components/inline-edit">InlineEdit</Link> and <Link to="/components/save-bar">SaveBar</Link> help users
						edit and save values.
					</li>
					<li>
						<Link to="/components/banner">Banner</Link> and <Link to="/components/notifications">Notifications</Link> display
						application messages.
					</li>
					<li>
						The <Link to="/examples">example pages</Link> show the components in complete pages.
					</li>
				</ul>
			</>
		),
	},
	{
		id: "umba",
		title: "Renamed to Umba",
		date: "31 December 2026",
		label: "Changed",
		body: (
			<>
				<p>The design system and its packages are now called Umba, and the logo has been updated.</p>
				<ul>
					<li>
						Import components from <code>@tumbati/umba-ui</code>.
					</li>
					<li>
						Run the command line tool as <code>@tumbati/umba</code>.
					</li>
				</ul>
			</>
		),
	},
	{
		id: "guides",
		title: "Documentation guides and Typeset",
		date: "31 December 2026",
		label: "New",
		body: (
			<>
				<p>
					The documentation now includes guides for{" "}
					<Link to="/docs/installation">installing</Link>, <Link to="/docs/theming">theming</Link> and the{" "}
					<Link to="/docs/cli">command line tool</Link>, and each component page lists its props.
				</p>
				<ul>
					<li>
						<Link to="/docs/typeset">Typeset</Link> styles rendered Markdown and other plain HTML.
					</li>
					<li>The theming guide includes an editor that generates the CSS for a custom theme.</li>
				</ul>
			</>
		),
	},
	{
		id: "hairlines",
		title: "Updated visual design",
		date: "31 December 2026",
		label: "Changed",
		body: (
			<>
				<p>Pages now use a single background divided by full-width lines.</p>
				<ul>
					<li>Cards, dialogs, sheets and tables use the same panel design.</li>
					<li>Corners are smaller and shadows are lighter.</li>
					<li>The dark theme uses a black background.</li>
					<li>
						<code>AppShell</code> accepts <code>flush</code> to remove the content padding, and its navigation scrolls to the
						current page.
					</li>
				</ul>
			</>
		),
	},
	{
		id: "rewrite",
		title: "Single-import components",
		date: "30 December 2026",
		label: "Changed",
		body: (
			<>
				<p>
					The component package was rewritten. Each component is now a single import that accepts its content as props.
				</p>
				<ul>
					<li>Components use Base UI for behaviour and Tailwind CSS 4 for styles.</li>
					<li>Light and dark colours are defined in one theme.</li>
					<li>The command line tool copies the source of any component into a project.</li>
				</ul>
			</>
		),
	},
	{
		id: "first",
		title: "Initial version",
		date: "31 August 2026",
		label: "New",
		body: <p>The first version included a component package, a documentation site and a command line tool.</p>,
	},
];

export default function Changelog() {
	return (
		<DocsPage
			page={page}
			sections={releases.map(({ id, title, date, label, body }) => ({
				id,
				title,
				body: (
					<div className="grid gap-4">
						<p className="flex items-center gap-3 text-ui text-muted-foreground">
							<Badge tone={label === "New" ? "brand" : "neutral"}>{label}</Badge>
							{date}
						</p>
						<Typeset className="max-w-2xl">{body}</Typeset>
					</div>
				),
			}))}
		/>
	);
}
