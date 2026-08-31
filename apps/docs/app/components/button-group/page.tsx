import { Button, ButtonGroup } from "@tumbati/tola-ui";
import { AlignCenterIcon, AlignLeftIcon, AlignRightIcon } from "lucide-react";

import { Demo, DemoSection } from "../demo";

export default function ButtonGroupPage() {
	return (
		<Demo title="Button Group" description="Groups buttons into a connected, segmented control.">
			<DemoSection label="Horizontal">
				<ButtonGroup>
					<Button variant="outline">Day</Button>
					<Button variant="outline">Week</Button>
					<Button variant="outline">Month</Button>
				</ButtonGroup>
			</DemoSection>
			<DemoSection label="Icons">
				<ButtonGroup>
					<Button variant="outline" size="icon">
						<AlignLeftIcon />
					</Button>
					<Button variant="outline" size="icon">
						<AlignCenterIcon />
					</Button>
					<Button variant="outline" size="icon">
						<AlignRightIcon />
					</Button>
				</ButtonGroup>
			</DemoSection>
			<DemoSection label="Vertical">
				<ButtonGroup orientation="vertical">
					<Button variant="outline">Top</Button>
					<Button variant="outline">Middle</Button>
					<Button variant="outline">Bottom</Button>
				</ButtonGroup>
			</DemoSection>
		</Demo>
	);
}
