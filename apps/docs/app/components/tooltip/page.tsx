import { Button, Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@tumbati/tola-ui";
import { PlusIcon } from "lucide-react";

import { Demo, DemoSection } from "../demo";

export default function TooltipPage() {
	return (
		<Demo title="Tooltip" description="A short label that appears on hover or focus, quick and graceful.">
			<TooltipProvider>
				<DemoSection label="Default">
					<Tooltip>
						<TooltipTrigger render={<Button variant="outline" size="icon" />}>
							<PlusIcon />
						</TooltipTrigger>
						<TooltipContent>Add item</TooltipContent>
					</Tooltip>
				</DemoSection>
				<DemoSection label="Sides">
					{(["top", "right", "bottom", "left"] as const).map((side) => (
						<Tooltip key={side}>
							<TooltipTrigger render={<Button variant="outline" />}>{side}</TooltipTrigger>
							<TooltipContent side={side}>On the {side}</TooltipContent>
						</Tooltip>
					))}
				</DemoSection>
			</TooltipProvider>
		</Demo>
	);
}
