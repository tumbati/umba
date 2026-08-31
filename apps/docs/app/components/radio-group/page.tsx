import { RadioGroup } from "@tumbati/tola-ui";

import { Demo, DemoSection } from "../demo";

const plans = [
	{ value: "free", label: "Free", description: "For personal projects." },
	{ value: "pro", label: "Pro", description: "For small teams." },
	{ value: "enterprise", label: "Enterprise", description: "For large organizations.", disabled: true },
];

export default function RadioGroupPage() {
	return (
		<Demo title="Radio Group" description="A set of mutually exclusive options, declared as a list.">
			<DemoSection label="Vertical">
				<RadioGroup label="Plan" options={plans} defaultValue="pro" />
			</DemoSection>
			<DemoSection label="Horizontal">
				<RadioGroup
					options={[
						{ value: "sm", label: "Small" },
						{ value: "md", label: "Medium" },
						{ value: "lg", label: "Large" },
					]}
					defaultValue="md"
					orientation="horizontal"
				/>
			</DemoSection>
			<DemoSection label="Error">
				<RadioGroup label="Shipping method" options={plans.slice(0, 2)} error="Select a plan to continue." />
			</DemoSection>
		</Demo>
	);
}
