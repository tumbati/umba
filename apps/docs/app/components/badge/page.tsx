import { Badge } from "@tumbati/tola-ui";

import { Demo, DemoSection } from "../demo";

const variants = ["default", "secondary", "destructive", "outline", "ghost"] as const;

export default function BadgePage() {
	return (
		<Demo title="Badge" description="A small status or count label.">
			<DemoSection label="Variants">
				{variants.map((variant) => (
					<Badge key={variant} variant={variant}>
						{variant}
					</Badge>
				))}
			</DemoSection>
		</Demo>
	);
}
