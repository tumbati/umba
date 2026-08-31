"use client";

import { NumberInput } from "@tumbati/tola-ui";
import * as React from "react";

import { Demo, DemoSection } from "../demo";

export default function NumberInputPage() {
	const [amount, setAmount] = React.useState<number | null>(1250.5);

	return (
		<Demo title="Number Input" description="Locale-aware, caret-stable number input with currency and step support.">
			<DemoSection label="Default">
				<NumberInput value={amount} onChange={setAmount} label="Amount" className="max-w-xs" />
			</DemoSection>
			<DemoSection label="Currency">
				<NumberInput defaultValue={99.99} currency="USD" label="Price" className="max-w-xs" />
			</DemoSection>
			<DemoSection label="Prefix / suffix">
				<NumberInput defaultValue={42} prefix="#" className="max-w-32" />
				<NumberInput defaultValue={5} suffix="kg" className="max-w-32" />
			</DemoSection>
			<DemoSection label="Disabled">
				<NumberInput defaultValue={10} disabled className="max-w-xs" />
			</DemoSection>
		</Demo>
	);
}
