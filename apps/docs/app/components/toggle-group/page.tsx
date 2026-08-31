import { ToggleGroup, ToggleGroupItem } from "@tumbati/tola-ui";
import { AlignCenterIcon, AlignLeftIcon, AlignRightIcon } from "lucide-react";

import { Demo, DemoSection } from "../demo";

export default function ToggleGroupPage() {
	return (
		<Demo title="Toggle Group" description="A segmented control of toggles, sharing one selection state.">
			<DemoSection label="Single selection">
				<ToggleGroup defaultValue={["left"]}>
					<ToggleGroupItem value="left" aria-label="Align left">
						<AlignLeftIcon />
					</ToggleGroupItem>
					<ToggleGroupItem value="center" aria-label="Align center">
						<AlignCenterIcon />
					</ToggleGroupItem>
					<ToggleGroupItem value="right" aria-label="Align right">
						<AlignRightIcon />
					</ToggleGroupItem>
				</ToggleGroup>
			</DemoSection>
			<DemoSection label="Outline variant">
				<ToggleGroup variant="outline" defaultValue={["center"]}>
					<ToggleGroupItem value="left" aria-label="Align left">
						<AlignLeftIcon />
					</ToggleGroupItem>
					<ToggleGroupItem value="center" aria-label="Align center">
						<AlignCenterIcon />
					</ToggleGroupItem>
					<ToggleGroupItem value="right" aria-label="Align right">
						<AlignRightIcon />
					</ToggleGroupItem>
				</ToggleGroup>
			</DemoSection>
		</Demo>
	);
}
