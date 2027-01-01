import { Badge, Button, Card, Checkbox, CodeBlock, Field, Input, Progress, Slider, Switch, Tabs, ThemeControls, type ThemeOptions, useTheme } from "@tumbati/umba-ui";

const unchanged: ThemeOptions = { accent: "tumbati", shade: "auto", neutral: "default", primary: "neutral", radius: "medium" };

function codeFor(options: ThemeOptions): string {
	const attributes = Object.entries(options)
		.filter(([name, value]) => unchanged[name as keyof ThemeOptions] !== value)
		.map(([name, value]) => ` data-${name}="${value}"`)
		.join("");

	return `<html lang="en"${attributes}>`;
}

export function ThemeStudio() {
	const { options } = useTheme();

	return (
		<div className="min-w-0 overflow-hidden rounded-xl shadow-raised">
			<div className="grid min-w-0 lg:grid-cols-[22rem_minmax(0,1fr)]">
				<ThemeControls className="content-start border-b bg-card p-4 sm:p-6 lg:border-r lg:border-b-0" />
				<div className="grid min-w-0 content-center p-4 sm:p-8">
					<Preview />
				</div>
			</div>
			<CodeBlock code={codeFor(options)} className="rounded-none border-t shadow-none" />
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
