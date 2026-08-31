import { Input } from "@tumbati/tola-ui";
import { MailIcon, SearchIcon } from "lucide-react";

import { Demo, DemoSection } from "../demo";

export default function InputPage() {
	return (
		<Demo title="Input" description="A text input, with optional label, icons, and error state.">
			<DemoSection label="Default">
				<Input placeholder="Email address" className="max-w-xs" />
			</DemoSection>
			<DemoSection label="With label">
				<Input label="Email" placeholder="you@example.com" className="max-w-xs" />
			</DemoSection>
			<DemoSection label="Icons">
				<Input iconLeft={<SearchIcon className="size-4" />} placeholder="Search…" className="max-w-xs" />
				<Input iconRight={<MailIcon className="size-4" />} placeholder="Email" className="max-w-xs" />
			</DemoSection>
			<DemoSection label="Password">
				<Input type="password" label="Password" placeholder="••••••••" className="max-w-xs" />
			</DemoSection>
			<DemoSection label="Error">
				<Input label="Email" defaultValue="not-an-email" error="Enter a valid email address." className="max-w-xs" />
			</DemoSection>
			<DemoSection label="Disabled">
				<Input placeholder="Disabled" disabled className="max-w-xs" />
			</DemoSection>
		</Demo>
	);
}
