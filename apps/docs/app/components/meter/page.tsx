import { Meter, MeterLabel, MeterTrack, MeterIndicator, MeterValue } from "@tumbati/tola-ui";

import { Demo, DemoSection } from "../demo";

export default function MeterPage() {
	return (
		<Demo title="Meter" description="A gauge for a value within a known range, distinct from Progress.">
			<DemoSection label="Storage used" className="rounded-lg border border-border bg-card p-6">
				<Meter value={78} className="w-full max-w-sm">
					<div className="flex items-center justify-between">
						<MeterLabel>Storage</MeterLabel>
						<MeterValue />
					</div>
					<MeterTrack>
						<MeterIndicator />
					</MeterTrack>
				</Meter>
			</DemoSection>
		</Demo>
	);
}
