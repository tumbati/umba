import { Textarea } from "@tumbati/tola-ui";

import { Demo, DemoSection } from "../demo";

export default function TextareaPage() {
	return (
		<Demo title="Textarea" description="A multi-line text input that sizes to its content.">
			<DemoSection label="Default">
				<Textarea placeholder="Write a message…" className="max-w-sm" />
			</DemoSection>
			<DemoSection label="Disabled">
				<Textarea placeholder="Disabled" disabled className="max-w-sm" />
			</DemoSection>
			<DemoSection label="Invalid">
				<Textarea aria-invalid defaultValue="Too short" className="max-w-sm" />
			</DemoSection>
		</Demo>
	);
}
