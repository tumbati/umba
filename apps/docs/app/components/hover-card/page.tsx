import { Avatar, AvatarFallback, HoverCard, HoverCardContent, HoverCardTrigger } from "@tumbati/tola-ui";
import Link from "next/link";

import { Demo, DemoSection } from "../demo";

export default function HoverCardPage() {
	return (
		<Demo title="Hover Card" description="A preview card that appears when hovering over a trigger.">
			<DemoSection label="Default">
				<HoverCard>
					<HoverCardTrigger render={<Link href="#" className="font-medium text-primary underline underline-offset-4" />}>
						@tola-ui
					</HoverCardTrigger>
					<HoverCardContent>
						<div className="flex gap-3">
							<Avatar>
								<AvatarFallback>TU</AvatarFallback>
							</Avatar>
							<div className="space-y-1">
								<p className="font-medium text-sm">Tola UI</p>
								<p className="text-muted-foreground text-xs">Tumbati's source-first component system.</p>
							</div>
						</div>
					</HoverCardContent>
				</HoverCard>
			</DemoSection>
		</Demo>
	);
}
