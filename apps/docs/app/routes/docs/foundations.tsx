import { cn, TextLink } from "@tumbati/umba-ui";
import { DocsPage, type DocsSection } from "~/docs-page";
import { guideAt } from "~/lib/pages";
import { metaFor } from "~/lib/site";

const page = guideAt("/docs/foundations");

export const meta = () => metaFor(page);

const colours = [
	{
		title: "Surfaces",
		description: "Backgrounds and borders for pages, panels and fields.",
		names: ["background", "surface", "card", "popover", "muted", "accent", "border", "input"],
	},
	{
		title: "Text and actions",
		description: "Primary actions are near-black in the light theme and near-white in the dark theme.",
		names: ["foreground", "surface-foreground", "muted-foreground", "primary", "secondary"],
	},
	{
		title: "Brand and selection",
		description: "The accent colour identifies the focused element and selected items. It is green unless the project chooses another colour.",
		names: ["brand", "selected", "selected-strong", "selected-muted"],
	},
	{
		title: "Statuses",
		description: "Display a text label with each status colour.",
		names: ["success", "success-muted", "warning", "warning-muted", "destructive", "destructive-muted", "info", "info-muted"],
	},
	{
		title: "Charts",
		description: "Series use these colours in order. The chart-rest colour represents all remaining values.",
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

const logos = [
	{ name: "Logo", file: "umba-logo" },
	{ name: "Symbol", file: "umba-mark" },
];

const sections: DocsSection[] = [
	{
		id: "logo",
		title: "Logo",
		description: "The symbol is the letter U with a component being added to it. Keep a space around it of at least the width of the green square.",
		body: (
			<ul className="grid gap-4 sm:grid-cols-2">
				{logos.flatMap(({ name, file }) =>
					(["light", "dark"] as const).map((theme) => (
						<li key={`${file}-${theme}`} data-theme={theme} className="grid gap-6 rounded-xl bg-background p-5 text-foreground shadow-raised">
							<img src={`/brand/${file}-${theme}.svg`} alt={`Umba ${name.toLowerCase()} for the ${theme} theme`} className="mx-auto my-8 h-12" />
							<TextLink href={`/brand/${file}-${theme}.svg`} download className="justify-self-start text-ui">
								Download {name.toLowerCase()} for the {theme} theme
							</TextLink>
						</li>
					)),
				)}
			</ul>
		),
	},
	...colours.map(({ title, description, names }) => ({
		id: title.toLowerCase().replaceAll(" ", "-"),
		title,
		description,
		body: swatches(names),
	})),
	{
		id: "type",
		title: "Typography",
		description: "Text styles and their classes.",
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
		description: "Small controls use smaller corners than panels.",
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
		title: "Shadows",
		description: "Shadows for raised panels, floating elements and dialogs.",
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
