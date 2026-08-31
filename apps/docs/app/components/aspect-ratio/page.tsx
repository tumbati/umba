import { AspectRatio } from "@tumbati/tola-ui";

import { Demo, DemoSection } from "../demo";

export default function AspectRatioPage() {
	return (
		<Demo title="Aspect Ratio" description="Constrains content to a fixed width-to-height ratio.">
			<DemoSection label="16 / 9">
				<AspectRatio ratio={16 / 9} className="max-w-sm overflow-hidden rounded-md bg-muted">
					<img
						src="https://images.unsplash.com/photo-1517059224940-d4af9eec41b7?w=480&h=270&fit=crop"
						alt="Landscape"
						className="h-full w-full object-cover"
					/>
				</AspectRatio>
			</DemoSection>
			<DemoSection label="1 / 1">
				<AspectRatio ratio={1} className="max-w-40 overflow-hidden rounded-md bg-muted">
					<img
						src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&h=200&fit=crop"
						alt="Square"
						className="h-full w-full object-cover"
					/>
				</AspectRatio>
			</DemoSection>
		</Demo>
	);
}
