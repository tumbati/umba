import { Button } from "@tumbati/tola-ui";
import { PlusIcon } from "lucide-react";

import { Demo, DemoSection } from "../demo";

const variants = ["default", "outline", "secondary", "ghost", "destructive", "link"] as const;
const sizes = ["xs", "sm", "default", "lg"] as const;

export default function ButtonPage() {
	return (
		<Demo title="Button" description="Hover for a subtle lift, press for a spring-back compression.">
			<DemoSection label="Variants">
				{variants.map((variant) => (
					<Button key={variant} variant={variant}>
						{variant}
					</Button>
				))}
			</DemoSection>
			<DemoSection label="Sizes">
				{sizes.map((size) => (
					<Button key={size} size={size}>
						Button
					</Button>
				))}
			</DemoSection>
			<DemoSection label="With icon">
				<Button>
					<PlusIcon />
					Add item
				</Button>
				<Button variant="outline" size="icon">
					<PlusIcon />
				</Button>
			</DemoSection>
			<DemoSection label="Disabled">
				<Button disabled>Disabled</Button>
				<Button variant="outline" disabled>
					Disabled
				</Button>
			</DemoSection>
		</Demo>
	);
}
