import { InputGroup, InputGroupAddon, InputGroupButton, InputGroupInput, InputGroupText } from "@tumbati/tola-ui";
import { MailIcon, SearchIcon } from "lucide-react";

import { Demo, DemoSection } from "../demo";

export default function InputGroupPage() {
	return (
		<Demo title="Input Group" description="A bordered container that composes an input with addons and buttons.">
			<DemoSection label="Icon addon">
				<InputGroup className="w-64">
					<InputGroupAddon>
						<SearchIcon />
					</InputGroupAddon>
					<InputGroupInput placeholder="Search…" />
				</InputGroup>
			</DemoSection>
			<DemoSection label="Text + button">
				<InputGroup className="w-72">
					<InputGroupAddon>
						<InputGroupText>https://</InputGroupText>
					</InputGroupAddon>
					<InputGroupInput placeholder="yourcompany.com" />
					<InputGroupAddon align="inline-end">
						<InputGroupButton>Check</InputGroupButton>
					</InputGroupAddon>
				</InputGroup>
			</DemoSection>
			<DemoSection label="Trailing icon">
				<InputGroup className="w-64">
					<InputGroupInput placeholder="Email" />
					<InputGroupAddon align="inline-end">
						<MailIcon />
					</InputGroupAddon>
				</InputGroup>
			</DemoSection>
		</Demo>
	);
}
