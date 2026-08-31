import { Avatar, AvatarFallback, AvatarImage } from "@tumbati/tola-ui";

import { Demo, DemoSection } from "../demo";

export default function AvatarPage() {
	return (
		<Demo title="Avatar" description="A user image with a fallback for when the image fails to load.">
			<DemoSection label="Default">
				<Avatar>
					<AvatarImage src="https://github.com/shadcn.png" alt="User" />
					<AvatarFallback>CN</AvatarFallback>
				</Avatar>
				<Avatar>
					<AvatarFallback>TU</AvatarFallback>
				</Avatar>
			</DemoSection>
			<DemoSection label="Sizes">
				<Avatar className="size-6">
					<AvatarFallback>XS</AvatarFallback>
				</Avatar>
				<Avatar className="size-9">
					<AvatarFallback>MD</AvatarFallback>
				</Avatar>
				<Avatar className="size-12">
					<AvatarFallback>LG</AvatarFallback>
				</Avatar>
			</DemoSection>
		</Demo>
	);
}
