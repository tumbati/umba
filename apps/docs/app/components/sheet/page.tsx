import {
	Button,
	Sheet,
	SheetContent,
	SheetDescription,
	SheetFooter,
	SheetHeader,
	SheetTitle,
	SheetTrigger,
} from "@tumbati/tola-ui";

import { Demo, DemoSection } from "../demo";

export default function SheetPage() {
	return (
		<Demo title="Sheet" description="A panel that slides in from an edge of the screen.">
			<DemoSection label="Sides">
				{(["right", "left", "top", "bottom"] as const).map((side) => (
					<Sheet key={side}>
						<SheetTrigger render={<Button variant="outline" />}>{side}</SheetTrigger>
						<SheetContent side={side}>
							<SheetHeader>
								<SheetTitle>Edit filters</SheetTitle>
								<SheetDescription>Opens from the {side} edge.</SheetDescription>
							</SheetHeader>
							<SheetFooter>
								<Button>Apply</Button>
							</SheetFooter>
						</SheetContent>
					</Sheet>
				))}
			</DemoSection>
		</Demo>
	);
}
