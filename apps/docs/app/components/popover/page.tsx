import { Button, Popover, PopoverContent, PopoverDescription, PopoverHeader, PopoverTitle, PopoverTrigger } from "@tumbati/tola-ui";

import { Demo, DemoSection } from "../demo";

export default function PopoverPage() {
	return (
		<Demo title="Popover" description="Non-modal floating content anchored to a trigger.">
			<DemoSection label="Default">
				<Popover>
					<PopoverTrigger render={<Button variant="outline" />}>Open popover</PopoverTrigger>
					<PopoverContent>
						<PopoverHeader>
							<PopoverTitle>Dimensions</PopoverTitle>
							<PopoverDescription>Set the dimensions for the layer.</PopoverDescription>
						</PopoverHeader>
					</PopoverContent>
				</Popover>
			</DemoSection>
		</Demo>
	);
}
