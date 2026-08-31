import { Slider } from "@tumbati/tola-ui";

import { Demo, DemoSection } from "../demo";

export default function SliderPage() {
	return (
		<Demo title="Slider" description="A draggable range input, single or dual-thumb.">
			<DemoSection label="Single thumb" className="rounded-lg border border-border bg-card p-6">
				<Slider defaultValue={[40]} className="max-w-sm" />
			</DemoSection>
			<DemoSection label="Range" className="rounded-lg border border-border bg-card p-6">
				<Slider defaultValue={[20, 80]} className="max-w-sm" />
			</DemoSection>
			<DemoSection label="Disabled" className="rounded-lg border border-border bg-card p-6">
				<Slider defaultValue={[60]} disabled className="max-w-sm" />
			</DemoSection>
		</Demo>
	);
}
