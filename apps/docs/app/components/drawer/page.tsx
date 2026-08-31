import {
	Button,
	Drawer,
	DrawerContent,
	DrawerDescription,
	DrawerFooter,
	DrawerHeader,
	DrawerTitle,
	DrawerTrigger,
} from "@tumbati/tola-ui";

import { Demo, DemoSection } from "../demo";

const SIDES = ["top", "right", "bottom", "left"] as const;

export default function DrawerPage() {
	return (
		<Demo title="Drawer" description="A modal surface that slides in from an edge, similar to Sheet.">
			<DemoSection label="Sides">
				<div className="flex flex-wrap gap-2">
					{SIDES.map((side) => (
						<Drawer key={side}>
							<DrawerTrigger render={<Button variant="outline" />}>{side}</DrawerTrigger>
							<DrawerContent side={side}>
								<DrawerHeader>
									<DrawerTitle>Confirm order</DrawerTitle>
									<DrawerDescription>Review your order before checkout. Opened from {side}.</DrawerDescription>
								</DrawerHeader>
								<DrawerFooter>
									<Button>Confirm</Button>
								</DrawerFooter>
							</DrawerContent>
						</Drawer>
					))}
				</div>
			</DemoSection>
		</Demo>
	);
}
