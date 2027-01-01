"use client";

import { Popover as PopoverPrimitive } from "@base-ui/react/popover";
import type { ReactElement, ReactNode } from "react";
import { cn } from "./cn";
import { floatingSurface } from "./styles";

type Placement = Pick<PopoverPrimitive.Positioner.Props, "side" | "align" | "sideOffset">;

export function Popover({
	trigger,
	label,
	title,
	description,
	open,
	defaultOpen,
	onOpenChange,
	side = "bottom",
	align = "start",
	sideOffset = 6,
	className,
	children,
}: Placement & {
	trigger: ReactElement;
	/** The accessible name of a popover without a title. */
	label?: string;
	title?: ReactNode;
	description?: ReactNode;
	open?: boolean;
	defaultOpen?: boolean;
	onOpenChange?: (open: boolean) => void;
	className?: string;
	children?: ReactNode;
}) {
	return (
		<PopoverPrimitive.Root open={open} defaultOpen={defaultOpen} onOpenChange={onOpenChange}>
			<PopoverPrimitive.Trigger render={trigger} />
			<PopoverPrimitive.Portal>
				<PopoverPrimitive.Positioner
					side={side}
					align={align}
					sideOffset={sideOffset}
					collisionPadding={8}
					className="z-50"
				>
					<PopoverPrimitive.Popup
						aria-label={label}
						className={cn(floatingSurface, "max-h-(--available-height) max-w-(--available-width) min-w-56 overflow-y-auto p-4 text-sm", className)}
					>
						{title || description ? (
							<div className="mb-3 grid gap-0.5">
								{title ? (
									<PopoverPrimitive.Title className="text-sm font-semibold tracking-tight">
										{title}
									</PopoverPrimitive.Title>
								) : null}
								{description ? (
									<PopoverPrimitive.Description className="text-ui text-muted-foreground">
										{description}
									</PopoverPrimitive.Description>
								) : null}
							</div>
						) : null}
						{children}
					</PopoverPrimitive.Popup>
				</PopoverPrimitive.Positioner>
			</PopoverPrimitive.Portal>
		</PopoverPrimitive.Root>
	);
}
