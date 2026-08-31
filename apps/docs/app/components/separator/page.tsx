import { Separator } from "@tumbati/tola-ui";

import { Demo, DemoSection } from "../demo";

export default function SeparatorPage() {
	return (
		<Demo title="Separator" description="A thin visual divider between content, horizontal or vertical.">
			<DemoSection label="Horizontal" className="flex flex-col gap-4 rounded-lg border border-border bg-card p-6">
				<div>
					<p className="font-medium text-sm">Tola</p>
					<p className="text-muted-foreground text-sm">Tumbati's component system.</p>
				</div>
				<Separator />
				<p className="text-muted-foreground text-sm">Below the separator.</p>
			</DemoSection>
			<DemoSection label="Vertical" className="flex h-6 items-center gap-4 rounded-lg border border-border bg-card p-6">
				<span className="text-sm">Docs</span>
				<Separator orientation="vertical" />
				<span className="text-sm">Components</span>
				<Separator orientation="vertical" />
				<span className="text-sm">GitHub</span>
			</DemoSection>
		</Demo>
	);
}
