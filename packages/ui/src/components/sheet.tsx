"use client";

import { Drawer } from "@base-ui/react/drawer";
import type { ReactElement } from "react";
import { cn } from "./cn";
import { type ModalContent, ModalLayout } from "./modal-layout";
import { backdropClass, modalSurface } from "./styles";

type SheetSide = "right" | "left" | "bottom";

const swipe = { right: "right", left: "left", bottom: "down" } as const;

const viewports: Record<SheetSide, string> = {
	right: "items-stretch justify-end",
	left: "items-stretch justify-start",
	bottom: "items-end justify-center",
};

const popups: Record<SheetSide, string> = {
	right: cn(
		"h-full w-[min(28rem,calc(100vw-2.5rem))] rounded-l-2xl [transform:translateX(var(--drawer-swipe-movement-x))]",
		"data-starting-style:[transform:translateX(100%)] data-ending-style:[transform:translateX(100%)]",
	),
	left: cn(
		"h-full w-[min(20rem,calc(100vw-2.5rem))] rounded-r-2xl [transform:translateX(var(--drawer-swipe-movement-x))]",
		"data-starting-style:[transform:translateX(-100%)] data-ending-style:[transform:translateX(-100%)]",
	),
	bottom: cn(
		"max-h-[85dvh] w-full max-w-2xl rounded-t-2xl [transform:translateY(var(--drawer-swipe-movement-y))]",
		"data-starting-style:[transform:translateY(100%)] data-ending-style:[transform:translateY(100%)]",
	),
};

export function Sheet({
	trigger,
	open,
	defaultOpen,
	onOpenChange,
	side = "right",
	className,
	...content
}: ModalContent & {
	trigger?: ReactElement;
	open?: boolean;
	defaultOpen?: boolean;
	onOpenChange?: (open: boolean) => void;
	side?: SheetSide;
	className?: string;
}) {
	return (
		<Drawer.Root open={open} defaultOpen={defaultOpen} onOpenChange={onOpenChange} swipeDirection={swipe[side]}>
			{trigger ? <Drawer.Trigger render={trigger} /> : null}
			<Drawer.Portal>
				<Drawer.Backdrop className={backdropClass} />
				<Drawer.Viewport className={cn("fixed inset-0 z-50 flex", viewports[side])}>
					<Drawer.Popup
						className={cn(
							modalSurface,
							"flex flex-col touch-auto transition-transform duration-350 ease-soft data-ending-style:duration-200 data-swiping:duration-0 data-swiping:select-none",
							popups[side],
							className,
						)}
					>
						<ModalLayout parts={Drawer} {...content} />
					</Drawer.Popup>
				</Drawer.Viewport>
			</Drawer.Portal>
		</Drawer.Root>
	);
}
