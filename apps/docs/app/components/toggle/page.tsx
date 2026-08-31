import { Toggle } from "@tumbati/tola-ui";
import { BoldIcon, ItalicIcon, UnderlineIcon } from "lucide-react";

import { Demo, DemoSection } from "../demo";

export default function TogglePage() {
	return (
		<Demo title="Toggle" description="A two-state button, typically used for formatting or filter controls.">
			<DemoSection label="Default">
				<Toggle aria-label="Bold">
					<BoldIcon />
				</Toggle>
				<Toggle aria-label="Italic" defaultPressed>
					<ItalicIcon />
				</Toggle>
			</DemoSection>
			<DemoSection label="Outline">
				<Toggle variant="outline" aria-label="Underline">
					<UnderlineIcon />
				</Toggle>
			</DemoSection>
			<DemoSection label="With text">
				<Toggle aria-label="Toggle italic">
					<ItalicIcon />
					Italic
				</Toggle>
			</DemoSection>
			<DemoSection label="Disabled">
				<Toggle disabled aria-label="Disabled">
					<BoldIcon />
				</Toggle>
			</DemoSection>
		</Demo>
	);
}
