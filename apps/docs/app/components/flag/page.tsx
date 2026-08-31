import { Flag } from "@tumbati/tola-ui";

import { Demo, DemoSection } from "../demo";

const codes = ["us", "gb", "ng", "ke", "mw", "jp", "de", "br"];

export default function FlagPage() {
	return (
		<Demo title="Flag" description="A country flag from the bundled SVG set, keyed by ISO 3166-1 alpha-2 code.">
			<DemoSection label="Default">
				{codes.map((code) => (
					<Flag key={code} code={code} />
				))}
			</DemoSection>
		</Demo>
	);
}
