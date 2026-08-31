"use client";

import { GripVerticalIcon } from "lucide-react";
import { Group, Panel, type GroupProps, type PanelProps, Separator, type SeparatorProps } from "react-resizable-panels";

import { cn } from "../../lib/utils";

function ResizablePanelGroup({ className, orientation = "horizontal", ...props }: GroupProps) {
	return (
		<Group
			data-slot="resizable-panel-group"
			data-orientation={orientation}
			orientation={orientation}
			className={cn(
				"flex h-full w-full in-data-[orientation=vertical]:flex-col",
				className,
			)}
			{...props}
		/>
	);
}

function ResizablePanel({ ...props }: PanelProps) {
	return <Panel data-slot="resizable-panel" {...props} />;
}

function ResizableHandle({
	className,
	withHandle,
	...props
}: SeparatorProps & { withHandle?: boolean }) {
	return (
		<Separator
			data-slot="resizable-handle"
			className={cn(
				"bg-border focus-visible:ring-ring/50 relative flex w-px items-center justify-center in-data-[orientation=vertical]:h-px in-data-[orientation=vertical]:w-full after:absolute after:inset-y-0 after:left-1/2 after:w-1 after:-translate-x-1/2 in-data-[orientation=vertical]:after:inset-x-0 in-data-[orientation=vertical]:after:left-0 in-data-[orientation=vertical]:after:h-1 in-data-[orientation=vertical]:after:w-full in-data-[orientation=vertical]:after:translate-x-0 in-data-[orientation=vertical]:after:-translate-y-1/2 focus-visible:ring-[3px] focus-visible:outline-hidden outline-none",
				className,
			)}
			{...props}
		>
			{withHandle && (
				<div className="bg-border z-10 flex size-3.5 items-center justify-center rounded-xs border">
					<GripVerticalIcon className="size-2.5" />
				</div>
			)}
		</Separator>
	);
}

export { ResizableHandle, ResizablePanel, ResizablePanelGroup };
