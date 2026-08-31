import { Image } from "@tumbati/tola-ui";

import { Demo, DemoSection } from "../demo";

export default function ImagePage() {
	return (
		<Demo title="Image" description="A plain lazy-loaded image element with sensible defaults.">
			<DemoSection label="Default">
				<Image
					src="https://images.unsplash.com/photo-1503023345310-bd7c1de61c7d?w=320&h=200&fit=crop"
					alt="Mountain landscape"
					className="h-40 w-64 rounded-md object-cover"
				/>
			</DemoSection>
		</Demo>
	);
}
