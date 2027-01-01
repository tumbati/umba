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
			<h2>The cost of importing a car</h2>
			<p>
				The total includes the purchase price, freight and duty. Calculate the <strong>full cost</strong> before paying a
				deposit.
			</p>
			<blockquote>The figures in this article are examples.</blockquote>
			<h3>Before paying a deposit</h3>
			<ol>
				<li>Request the chassis number and check it.</li>
				<li>
					Compare the freight cost for each port.
					<ul>
						<li>Dar es Salaam</li>
						<li>Beira</li>
					</ul>
				</li>
				<li>
					Keep the invoice as <code>invoice.pdf</code>.
				</li>
			</ol>
			<h3>Example costs</h3>
			<table tabIndex={0} aria-label="Example costs">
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
						<td>MWK&nbsp;9,000,000</td>
					</tr>
					<tr>
						<td>Duty</td>
						<td>Revenue authority</td>
						<td>MWK&nbsp;5,400,000</td>
					</tr>
					<tr>
						<td>Freight</td>
						<td>Shipping line</td>
						<td>MWK&nbsp;2,500,000</td>
					</tr>
				</tbody>
			</table>
		</>
	);
}
