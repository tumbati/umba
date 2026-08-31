import {
	ContextMenu,
	ContextMenuContent,
	ContextMenuItem,
	ContextMenuLabel,
	ContextMenuSeparator,
	ContextMenuTrigger,
} from "@tumbati/tola-ui";

import { Demo, DemoSection } from "../demo";

export default function ContextMenuPage() {
	return (
		<Demo title="Context Menu" description="A menu that appears on right-click, anchored to the cursor.">
			<DemoSection label="Right-click the area below">
				<ContextMenu>
					<ContextMenuTrigger className="flex h-32 w-full items-center justify-center rounded-md border border-dashed border-border text-muted-foreground text-sm">
						Right click here
					</ContextMenuTrigger>
					<ContextMenuContent>
						<ContextMenuLabel>Actions</ContextMenuLabel>
						<ContextMenuSeparator />
						<ContextMenuItem>Copy</ContextMenuItem>
						<ContextMenuItem>Paste</ContextMenuItem>
						<ContextMenuSeparator />
						<ContextMenuItem variant="destructive">Delete</ContextMenuItem>
					</ContextMenuContent>
				</ContextMenu>
			</DemoSection>
		</Demo>
	);
}
