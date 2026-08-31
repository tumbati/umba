import { Checkbox, Input, Label } from "@tumbati/tola-ui";

import { Demo, DemoSection } from "../demo";

export default function LabelPage() {
	return (
		<Demo title="Label" description="An accessible label, paired with any form control via htmlFor.">
			<DemoSection label="With input" className="flex flex-col items-start gap-2 rounded-lg border border-border bg-card p-6">
				<Label htmlFor="label-demo-input">Email</Label>
				<Input id="label-demo-input" placeholder="you@example.com" className="max-w-xs" />
			</DemoSection>
			<DemoSection label="With checkbox" className="flex flex-col items-start gap-2 rounded-lg border border-border bg-card p-6">
				<div className="flex items-center gap-2">
					<Checkbox id="label-demo-checkbox" />
					<Label htmlFor="label-demo-checkbox">Accept terms</Label>
				</div>
			</DemoSection>
		</Demo>
	);
}
