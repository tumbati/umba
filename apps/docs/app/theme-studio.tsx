import { Badge, Button, Card, Checkbox, CodeBlock, cn, Field, Input, Progress, SegmentedControl, Slider, Switch, Tabs } from "@tumbati/umba-ui";
import { Check } from "lucide-react";
import { type CSSProperties, useState } from "react";

const accents = [
	{ name: "Green", light: "#15803d", dark: "#42c26a", ink: "#06210f" },
	{ name: "Blue", light: "#0062c4", dark: "#62b0ff", ink: "#04182e" },
	{ name: "Violet", light: "#6d3fd1", dark: "#b09bff", ink: "#170a38" },
	{ name: "Orange", light: "#a34708", dark: "#ffab52", ink: "#2b1300" },
	{ name: "Pink", light: "#b8245a", dark: "#ff8fb4", ink: "#36041a" },
	{ name: "Black", light: "#171717", dark: "#ededed", ink: "#0a0a0a" },
];

type Accent = (typeof accents)[number];

const corners = [
	{ value: "0rem", label: "None" },
	{ value: "0.25rem", label: "Small" },
	{ value: "0.5rem", label: "Medium" },
	{ value: "0.75rem", label: "Large" },
];

function variablesFor({ light, dark, ink }: Accent, radius: string): Record<`--${string}`, string> {
	return {
		"--radius": radius,
		"--selected": `light-dark(${light}, ${dark})`,
		"--selected-foreground": `light-dark(#ffffff, ${ink})`,
		"--selected-muted": "color-mix(in oklab, var(--selected) 8%, var(--card))",
		"--ring": "var(--selected)",
	};
}

export function ThemeStudio() {
	const [accent, setAccent] = useState<Accent>(accents[0]!);
	const [radius, setRadius] = useState("0.5rem");
	const variables = variablesFor(accent, radius);
	const css = `:root,\n[data-theme] {\n${Object.entries(variables)
		.map(([name, value]) => `  ${name}: ${value};`)
		.join("\n")}\n}`;

	return (
		<div className="min-w-0 overflow-hidden rounded-xl shadow-raised">
			<div className="flex flex-wrap items-center gap-x-8 gap-y-4 border-b bg-card p-4 sm:px-6">
				<fieldset className="flex items-center gap-3">
					<legend className="float-left text-ui font-medium">Selection colour</legend>
					<div className="flex gap-2">
						{accents.map((option) => (
							<label
								key={option.name}
								title={option.name}
								className="relative flex size-6 cursor-pointer items-center justify-center rounded-full has-focus-visible:ring-3 has-focus-visible:ring-ring/40"
								style={{ background: `light-dark(${option.light}, ${option.dark})`, color: `light-dark(#ffffff, ${option.ink})` }}
							>
								<input
									type="radio"
									name="accent"
									className="sr-only"
									checked={option === accent}
									onChange={() => setAccent(option)}
								/>
								<span className="sr-only">{option.name}</span>
								{option === accent ? <Check aria-hidden="true" strokeWidth={3} className="size-3.5" /> : null}
							</label>
						))}
					</div>
				</fieldset>
				<div className="flex items-center gap-3">
					<span className="text-ui font-medium">Corners</span>
					<SegmentedControl size="sm" label="Corners" options={corners} value={radius} onValueChange={setRadius} />
				</div>
			</div>
			<div className="grid min-w-0 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
				<div className="min-w-0 p-4 sm:p-8" style={variables as CSSProperties}>
					<Preview />
				</div>
				<CodeBlock code={css} className={cn("rounded-none shadow-none max-lg:border-t lg:border-l")} />
			</div>
		</div>
	);
}

function Preview() {
	return (
		<Card
			title="Delivery"
			description="Delivery options after customs clearance."
			actions={
				<Badge dot tone="brand">
					Ready
				</Badge>
			}
			footer={
				<>
					<span>Saved just now</span>
					<Button size="sm" variant="primary">
						Book a driver
					</Button>
				</>
			}
		>
			<Tabs
				tabs={[
					{
						value: "home",
						label: "Home delivery",
						content: (
							<div className="grid gap-5">
								<Field label="Area">
									<Input defaultValue="Area 47, Lilongwe" />
								</Field>
								<Checkbox defaultChecked label="Add insurance" description="Covers the car from the port to the delivery address." />
								<Switch defaultChecked label="Send delivery updates by text message" />
								<Slider showValue aria-label="Deposit" defaultValue={60} />
								<Progress label="Customs clearance" value={72} />
							</div>
						),
					},
					{ value: "yard", label: "Yard collection", content: <p className="text-sm">Collect the car from the yard within five days.</p> },
				]}
			/>
		</Card>
	);
}
