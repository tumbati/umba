"use client";

import { Tooltip as TooltipPrimitive } from "@base-ui/react/tooltip";
import type { ReactElement, ReactNode } from "react";
import { cn } from "./cn";
import { Kbd } from "./kbd";
import { floatingSurface } from "./styles";

export function Tooltip({
	label,
	shortcut,
	side = "top",
	delay = 300,
	children,
}: {
	label: ReactNode;
	shortcut?: string;
	side?: "top" | "right" | "bottom" | "left";
	delay?: number;
	children: ReactElement;
}) {
	return (
		<TooltipPrimitive.Root>
			<TooltipPrimitive.Trigger delay={delay} render={children} />
			<TooltipPrimitive.Portal>
				<TooltipPrimitive.Positioner side={side} sideOffset={6} collisionPadding={8} className="z-60">
					<TooltipPrimitive.Popup
						className={cn(
							floatingSurface,
							"flex max-w-72 items-center gap-2 rounded-lg px-2.5 py-1.5 text-xs font-medium text-pretty",
						)}
					>
						{label}
						{shortcut ? <Kbd className="-mr-1">{shortcut}</Kbd> : null}
					</TooltipPrimitive.Popup>
				</TooltipPrimitive.Positioner>
			</TooltipPrimitive.Portal>
		</TooltipPrimitive.Root>
	);
}
