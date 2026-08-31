import { Progress, ProgressLabel, ProgressTrack, ProgressIndicator, ProgressValue } from "@tumbati/tola-ui";

import { Demo, DemoSection } from "../demo";

export default function ProgressPage() {
	return (
		<Demo title="Progress" description="A determinate progress bar with an optional label and value.">
			<DemoSection label="With label" className="rounded-lg border border-border bg-card p-6">
				<Progress value={64} className="w-full max-w-sm">
					<div className="flex items-center justify-between">
						<ProgressLabel>Uploading</ProgressLabel>
						<ProgressValue />
					</div>
					<ProgressTrack>
						<ProgressIndicator />
					</ProgressTrack>
				</Progress>
			</DemoSection>
			<DemoSection label="Bare" className="rounded-lg border border-border bg-card p-6">
				<Progress value={32} className="w-full max-w-sm">
					<ProgressTrack>
						<ProgressIndicator />
					</ProgressTrack>
				</Progress>
			</DemoSection>
		</Demo>
	);
}
