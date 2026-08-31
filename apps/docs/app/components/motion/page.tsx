import { Card, CardContent, FadeIn, MotionItem, MotionList } from "@tumbati/tola-ui";

import { Demo, DemoSection } from "../demo";

const items = ["First", "Second", "Third"];

export default function MotionPage() {
	return (
		<Demo title="Motion" description="Shared spring presets and helper components — the Apple-smooth feel behind every Tola animation.">
			<DemoSection label="FadeIn">
				<FadeIn className="rounded-lg border border-border bg-card p-6 text-sm">
					Fades and lifts in with the house spring on mount.
				</FadeIn>
			</DemoSection>
			<DemoSection label="MotionList / MotionItem" className="flex flex-col gap-2 rounded-lg border border-border bg-card p-6">
				<MotionList className="flex flex-col gap-2">
					{items.map((item) => (
						<MotionItem key={item}>
							<Card size="sm">
								<CardContent>{item}</CardContent>
							</Card>
						</MotionItem>
					))}
				</MotionList>
			</DemoSection>
		</Demo>
	);
}
