import { cn } from "@tumbati/umba-ui";
import { DocsPage, type DocsSection } from "~/docs-page";
import { guideAt, metaFor } from "~/lib/pages";

const page = guideAt("/docs/foundations");

export const meta = () => metaFor(page);

const colours = [
	{
		title: "Surfaces",
		description: "The page is a quiet off-white or black. White and raised panels hold what can be read or pressed.",
		names: ["background", "surface", "card", "popover", "muted", "accent", "border", "input"],
	},
	{
		title: "Ink and actions",
		description: "Primary actions are near-black in light and near-white in dark.",
		names: ["foreground", "surface-foreground", "muted-foreground", "primary", "secondary"],
	},
	{
		title: "Brand and selection",
		description: "Green marks the brand, the focus ring and whatever is selected.",
		names: ["brand", "selected", "selected-muted", "ring"],
	},
	{
		title: "States",
		description: "A state is always written in words as well as shown in colour.",
		names: ["success", "success-muted", "warning", "warning-muted", "destructive", "destructive-muted", "info", "info-muted"],
	},
	{
		title: "Charts",
		description: "Series take these colours in order. The last one stands for everything else.",
		names: ["chart-1", "chart-2", "chart-3", "chart-4", "chart-5", "chart-6", "chart-rest"],
	},
];

const type = [
	{ name: "Display", className: "text-4xl font-semibold tracking-[-0.05em]" },
	{ name: "Page title", className: "text-2xl font-semibold tracking-[-0.04em]" },
	{ name: "Section title", className: "text-sm font-semibold tracking-tight" },
	{ name: "Body", className: "text-sm" },
	{ name: "Interface", className: "text-ui" },
	{ name: "Small print", className: "text-xs text-muted-foreground" },
];

const shadows = ["shadow-raised", "shadow-floating", "shadow-modal"];
const radii = ["rounded-sm", "rounded-md", "rounded-lg", "rounded-xl", "rounded-2xl"];

const swatches = (names: string[]) => (
	<ul className="grid grid-cols-2 gap-x-4 gap-y-6 sm:grid-cols-4">
		{names.map((name) => (
			<li key={name} className="grid gap-2.5">
				<span className="h-16 rounded-lg shadow-raised" style={{ background: `var(--${name})` }} />
				<code className="font-mono text-xs text-muted-foreground">{name}</code>
			</li>
		))}
	</ul>
);

const sections: DocsSection[] = [
	...colours.map(({ title, description, names }) => ({
		id: title.toLowerCase().replaceAll(" ", "-"),
		title,
		description,
		body: swatches(names),
	})),
	{
		id: "type",
		title: "Type",
		description: "Geist in six sizes. The larger the text, the tighter it is set.",
		body: (
			<ul className="divide-y border-y *:py-4">
				{type.map(({ name, className }) => (
					<li key={name} className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
						<span className={className}>{name}</span>
						<code className="font-mono text-xs text-muted-foreground">{className}</code>
					</li>
				))}
			</ul>
		),
	},
	{
		id: "corners",
		title: "Corners",
		description: "Small controls take small corners, and panels take larger ones.",
		body: (
			<ul className="flex flex-wrap gap-6">
				{radii.map((name) => (
					<li key={name} className="grid justify-items-center gap-2.5">
						<span className={cn("size-20 bg-card shadow-raised", name)} />
						<code className="font-mono text-xs text-muted-foreground">{name}</code>
					</li>
				))}
			</ul>
		),
	},
	{
		id: "depth",
		title: "Depth",
		description: "Edges are fine lines. Only what floats casts a shadow you notice.",
		body: (
			<ul className="grid gap-6 sm:grid-cols-3">
				{shadows.map((name) => (
					<li key={name} className="grid gap-4">
						<span className={cn("h-24 rounded-xl bg-popover", name)} />
						<code className="font-mono text-xs text-muted-foreground">{name}</code>
					</li>
				))}
			</ul>
		),
	},
];

export default function Foundations() {
	return <DocsPage page={page} sections={sections} />;
}
