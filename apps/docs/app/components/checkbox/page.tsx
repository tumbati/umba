import { Checkbox } from "@tumbati/tola-ui";

import { Demo, DemoSection } from "../demo";

export default function CheckboxPage() {
	return (
		<Demo title="Checkbox" description="A single checkbox, or a labeled field with description and error support.">
			<DemoSection label="States" className="flex flex-col items-start gap-3 rounded-lg border border-border bg-card p-6">
				<Checkbox label="Accept terms and conditions" defaultChecked />
				<Checkbox label="Subscribe to newsletter" />
				<Checkbox label="Disabled, unchecked" disabled />
				<Checkbox label="Disabled, checked" disabled defaultChecked />
			</DemoSection>
			<DemoSection label="With description" className="flex flex-col items-start gap-3 rounded-lg border border-border bg-card p-6">
				<Checkbox
					label="Use 2FA"
					description="Require a one-time code at every sign-in."
					align="start"
					required
				/>
			</DemoSection>
			<DemoSection label="Error" className="flex flex-col items-start gap-3 rounded-lg border border-border bg-card p-6">
				<Checkbox label="I agree to the terms" error="You must accept the terms to continue." />
			</DemoSection>
		</Demo>
	);
}
