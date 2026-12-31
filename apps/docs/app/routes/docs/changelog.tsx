import { Badge, Typeset } from "@tumbati/umba-ui";
import type { ReactNode } from "react";
import { Link } from "react-router";
import { DocsPage } from "~/docs-page";
import { guideAt, metaFor } from "~/lib/pages";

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
		id: "umba",
		title: "A new name, Umba",
		date: "31 December 2026",
		label: "Changed",
		body: (
			<>
				<p>The design system is now called Umba, and its logo has changed to match.</p>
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
		title: "Guides, props and Typeset",
		date: "31 December 2026",
		label: "New",
		body: (
			<>
				<p>
					The site now explains how to use Umba as well as showing it. There are guides for{" "}
					<Link to="/docs/installation">installing</Link>, <Link to="/docs/theming">theming</Link> and the{" "}
					<Link to="/docs/cli">command line tool</Link>, and every component page lists its props.
				</p>
				<ul>
					<li>
						<Link to="/docs/typeset">Typeset</Link> styles rendered markdown and other plain HTML with three controls.
					</li>
					<li>The theming guide has a live studio that writes the stylesheet for you.</li>
				</ul>
			</>
		),
	},
	{
		id: "hairlines",
		title: "A flatter, sharper look",
		date: "31 December 2026",
		label: "Changed",
		body: (
			<>
				<p>Pages now sit on one flat canvas, divided by fine lines that run from edge to edge.</p>
				<ul>
					<li>Cards, dialogs, sheets and tables share one panel that reaches the edges of its tray.</li>
					<li>Corners are tighter and shadows are softer.</li>
					<li>The dark theme starts from true black.</li>
					<li>
						<code>AppShell</code> accepts <code>flush</code> for pages that draw their own lines, and its navigation scrolls
						to the current page.
					</li>
				</ul>
			</>
		),
	},
	{
		id: "rewrite",
		title: "Rewritten as one package",
		date: "30 December 2026",
		label: "Changed",
		body: (
			<>
				<p>
					Umba was rebuilt from the ground up. The parts you had to assemble are gone, and each component now does a whole job
					in a single import.
				</p>
				<ul>
					<li>Behaviour comes from Base UI, and styles from Tailwind CSS 4.</li>
					<li>Light and dark live in one theme, with green for the brand, focus and selection.</li>
					<li>The command line tool copies the source of any component into a project.</li>
				</ul>
			</>
		),
	},
	{
		id: "first",
		title: "The first version",
		date: "31 August 2026",
		label: "New",
		body: <p>The design system began with a restyled set of components, a documentation site and a command line tool.</p>,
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
