import { CodeBlock, Slider, Typeset } from "@tumbati/umba-ui";
import { type CSSProperties, useState } from "react";

const controls = [
	{ name: "--typeset-size", label: "Size", unit: "rem", min: 0.75, max: 1.375, step: 0.0625, start: 1 },
	{ name: "--typeset-leading", label: "Leading", unit: "", min: 1.3, max: 2, step: 0.05, start: 1.7 },
	{ name: "--typeset-flow", label: "Flow", unit: "", min: 0.6, max: 2, step: 0.05, start: 1.25 },
];

export function TypesetStudio() {
	const [values, setValues] = useState(() => Object.fromEntries(controls.map(({ name, start }) => [name, start])));
	const variables = Object.fromEntries(controls.map(({ name, unit }) => [name, `${values[name]}${unit}`]));
	const css = `.typeset-article {\n${Object.entries(variables)
		.map(([name, value]) => `  ${name}: ${value};`)
		.join("\n")}\n}`;

	return (
		<div className="min-w-0 rounded-xl shadow-raised">
			<div className="grid gap-x-8 gap-y-2 rounded-t-xl border-b bg-card p-4 sm:grid-cols-3 sm:px-6">
				{controls.map(({ name, label, min, max, step }) => (
					<div key={name} className="grid gap-1">
						<span className="flex justify-between text-ui">
							<span className="font-medium">{label}</span>
							<span className="font-mono text-muted-foreground">{variables[name]}</span>
						</span>
						<Slider
							aria-label={label}
							min={min}
							max={max}
							step={step}
							value={values[name] ?? min}
							onValueChange={(value) => setValues((current) => ({ ...current, [name]: value }))}
						/>
					</div>
				))}
			</div>
			<Typeset className="mx-auto max-w-2xl px-4 py-10 sm:px-8" style={variables as CSSProperties}>
				<Article />
			</Typeset>
			<CodeBlock code={css} className="rounded-t-none border-t shadow-none" />
		</div>
	);
}

function Article() {
	return (
		<>
			<h2>What it costs to bring a car home</h2>
			<p>
				The price on the dealer's page is only the start. Freight, duty and clearing can add <strong>more than half</strong>{" "}
				again, so work out the total before you pay a deposit.
			</p>
			<blockquote>The cheapest car is the one whose full cost you knew on the first day.</blockquote>
			<h3>Before you pay</h3>
			<ol>
				<li>Ask for the chassis number and check it.</li>
				<li>
					Compare the freight for each port.
					<ul>
						<li>Dar es Salaam is often quicker.</li>
						<li>Beira is closer to Blantyre.</li>
					</ul>
				</li>
				<li>
					Keep the invoice as <code>invoice.pdf</code>.
				</li>
			</ol>
			<h3>A worked example</h3>
			<table>
				<thead>
					<tr>
						<th>Item</th>
						<th>Paid to</th>
						<th>Cost</th>
					</tr>
				</thead>
				<tbody>
					<tr>
						<td>Car</td>
						<td>Dealer</td>
						<td>$5,200</td>
					</tr>
					<tr>
						<td>Duty</td>
						<td>Revenue authority</td>
						<td>$3,100</td>
					</tr>
					<tr>
						<td>Freight</td>
						<td>Shipping line</td>
						<td>$1,450</td>
					</tr>
				</tbody>
			</table>
		</>
	);
}
