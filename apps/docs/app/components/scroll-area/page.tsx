import { ScrollArea, Separator } from "@tumbati/tola-ui";

import { Demo, DemoSection } from "../demo";

const tags = Array.from({ length: 30 }, (_, i) => `Tag ${i + 1}`);

export default function ScrollAreaPage() {
	return (
		<Demo title="Scroll Area" description="A scrollable region with a themed, unobtrusive scrollbar.">
			<DemoSection label="Default">
				<ScrollArea className="h-72 w-56 rounded-md border border-border">
					<div className="p-4">
						<h4 className="mb-2 font-medium text-sm">Tags</h4>
						{tags.map((tag) => (
							<div key={tag}>
								<div className="py-1.5 text-sm">{tag}</div>
								<Separator />
							</div>
						))}
					</div>
				</ScrollArea>
			</DemoSection>
		</Demo>
	);
}
