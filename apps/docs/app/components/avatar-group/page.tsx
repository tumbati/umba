import { Avatar, AvatarFallback, AvatarGroup } from "@tumbati/tola-ui";

import { Demo, DemoSection } from "../demo";

const initials = ["AC", "BO", "CN", "DM", "EA"];

export default function AvatarGroupPage() {
	return (
		<Demo title="Avatar Group" description="A stack of overlapping avatars with an overflow indicator.">
			<DemoSection label="All visible">
				<AvatarGroup>
					{initials.slice(0, 3).map((initial) => (
						<Avatar key={initial}>
							<AvatarFallback>{initial}</AvatarFallback>
						</Avatar>
					))}
				</AvatarGroup>
			</DemoSection>
			<DemoSection label="With overflow">
				<AvatarGroup max={3}>
					{initials.map((initial) => (
						<Avatar key={initial}>
							<AvatarFallback>{initial}</AvatarFallback>
						</Avatar>
					))}
				</AvatarGroup>
			</DemoSection>
		</Demo>
	);
}
