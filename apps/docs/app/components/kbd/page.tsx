import { Kbd, KbdGroup } from "@tumbati/tola-ui";

import { Demo, DemoSection } from "../demo";

export default function KbdPage() {
	return (
		<Demo title="Kbd" description="A styled key label for displaying keyboard shortcuts.">
			<DemoSection label="Single">
				<Kbd>⌘</Kbd>
				<Kbd>Enter</Kbd>
				<Kbd>Esc</Kbd>
			</DemoSection>
			<DemoSection label="Group">
				<KbdGroup>
					<Kbd>⌘</Kbd>
					<Kbd>K</Kbd>
				</KbdGroup>
			</DemoSection>
		</Demo>
	);
}
