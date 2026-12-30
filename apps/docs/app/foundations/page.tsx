import { Card, PageHeader } from "@tumbati/tola-ui";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Foundations" };

const colours = [
	{
		title: "Surfaces",
		description: "Panels sit on a tray, and the tray sits on the page.",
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
	{ name: "Page title", className: "text-2xl font-semibold tracking-[-0.03em]" },
	{ name: "Section title", className: "text-sm font-semibold tracking-tight" },
	{ name: "Body", className: "text-sm" },
	{ name: "Interface", className: "text-ui" },
	{ name: "Small print", className: "text-xs text-muted-foreground" },
];

const shadows = ["raised", "floating", "modal"];
const radii = ["sm", "md", "lg", "xl", "2xl"];

export default function Foundations() {
	return (
		<div className="grid min-w-0 grid-cols-1 gap-6">
			<PageHeader
				title="Foundations"
				description="Every component reads these values. Changing one in a project's stylesheet changes it everywhere."
				className="mb-4"
			/>
			{colours.map(({ title, description, names }) => (
				<Card key={title} title={title} description={description}>
					<ul className="grid grid-cols-2 gap-4 sm:grid-cols-4">
						{names.map((name) => (
							<li key={name} className="grid gap-2 text-ui">
								<span className="h-12 rounded-lg shadow-raised" style={{ background: `var(--${name})` }} />
								<span className="text-muted-foreground">{name}</span>
							</li>
						))}
					</ul>
				</Card>
			))}
			<Card title="Type" description="Geist in five sizes.">
				<ul className="divide-y *:py-3">
					{type.map(({ name, className }) => (
						<li key={name} className="flex items-baseline justify-between gap-4">
							<span className={className}>{name}</span>
							<code className="font-mono text-xs text-muted-foreground">{className}</code>
						</li>
					))}
				</ul>
			</Card>
			<Card title="Corners and depth" description="Edges are hairlines. Shadows only appear on what floats.">
				<div className="grid gap-8 p-2">
					<ul className="flex flex-wrap gap-6">
						{radii.map((name) => (
							<li key={name} className="grid justify-items-center gap-2 text-ui text-muted-foreground">
								<span className="size-14 bg-muted" style={{ borderRadius: `var(--radius-${name})` }} />
								{name}
							</li>
						))}
					</ul>
					<ul className="flex flex-wrap gap-8">
						{shadows.map((name) => (
							<li key={name} className="grid justify-items-center gap-3 text-ui text-muted-foreground">
								<span className="h-16 w-28 rounded-xl bg-popover" style={{ boxShadow: `var(--shadow-${name})` }} />
								{name}
							</li>
						))}
					</ul>
				</div>
			</Card>
		</div>
	);
}
