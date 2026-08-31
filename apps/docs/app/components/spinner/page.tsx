import { Button, Spinner } from "@tumbati/tola-ui";

import { Demo, DemoSection } from "../demo";

export default function SpinnerPage() {
	return (
		<Demo title="Spinner" description="A loading indicator, sized to match its context.">
			<DemoSection label="Sizes">
				<Spinner className="size-4" />
				<Spinner className="size-6" />
				<Spinner className="size-8" />
			</DemoSection>
			<DemoSection label="In a button">
				<Button disabled>
					<Spinner className="size-4" />
					Saving…
				</Button>
			</DemoSection>
		</Demo>
	);
}
