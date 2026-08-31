import { ResizableHandle, ResizablePanel, ResizablePanelGroup } from "@tumbati/tola-ui";

import { Demo, DemoSection } from "../demo";

export default function ResizablePage() {
	return (
		<Demo title="Resizable" description="Draggable panel groups, wrapping react-resizable-panels.">
			<DemoSection label="Horizontal">
				<ResizablePanelGroup className="h-48 max-w-md rounded-lg border border-border">
					<ResizablePanel defaultSize={50}>
						<div className="flex h-full items-center justify-center text-muted-foreground text-sm">One</div>
					</ResizablePanel>
					<ResizableHandle withHandle />
					<ResizablePanel defaultSize={50}>
						<div className="flex h-full items-center justify-center text-muted-foreground text-sm">Two</div>
					</ResizablePanel>
				</ResizablePanelGroup>
			</DemoSection>
			<DemoSection label="Vertical">
				<ResizablePanelGroup orientation="vertical" className="h-48 max-w-md rounded-lg border border-border">
					<ResizablePanel defaultSize={50}>
						<div className="flex h-full items-center justify-center text-muted-foreground text-sm">Top</div>
					</ResizablePanel>
					<ResizableHandle withHandle />
					<ResizablePanel defaultSize={50}>
						<div className="flex h-full items-center justify-center text-muted-foreground text-sm">Bottom</div>
					</ResizablePanel>
				</ResizablePanelGroup>
			</DemoSection>
		</Demo>
	);
}
