"use client";

import { Dialog as DialogPrimitive } from "@base-ui/react/dialog";
import type { ReactElement } from "react";
import { Button, type ButtonProps } from "./button";
import { cn } from "./cn";
import { type ModalContent, ModalLayout } from "./modal-layout";
import { backdropClass, modalSurface } from "./styles";

export type DialogSize = "sm" | "md" | "lg" | "xl";

const widths: Record<DialogSize, string> = {
	sm: "sm:max-w-md",
	md: "sm:max-w-lg",
	lg: "sm:max-w-2xl",
	xl: "sm:max-w-5xl",
};

export const dialogPopupClass = cn(
	modalSurface,
	"fixed inset-x-0 bottom-0 z-50 flex max-h-[92dvh] w-full flex-col rounded-t-2xl",
	"transition-[opacity,scale,translate] duration-250 ease-soft data-ending-style:duration-150",
	"data-starting-style:translate-y-full data-ending-style:translate-y-full",
	"sm:inset-x-auto sm:top-1/2 sm:bottom-auto sm:left-1/2 sm:max-h-[min(48rem,calc(100dvh-3rem))] sm:-translate-x-1/2 sm:-translate-y-1/2 sm:rounded-2xl",
	"sm:data-starting-style:translate-y-[calc(-50%+0.75rem)] sm:data-starting-style:scale-[0.98] sm:data-starting-style:opacity-0",
	"sm:data-ending-style:-translate-y-1/2 sm:data-ending-style:scale-[0.98] sm:data-ending-style:opacity-0",
);

export interface DialogProps extends ModalContent {
	trigger?: ReactElement;
	open?: boolean;
	defaultOpen?: boolean;
	onOpenChange?: (open: boolean) => void;
	size?: DialogSize;
	/** Prevents an outside click from closing the dialog and losing unsaved work. */
	persistent?: boolean;
	className?: string;
}

export function Dialog({
	trigger,
	open,
	defaultOpen,
	onOpenChange,
	size = "md",
	persistent = false,
	className,
	...content
}: DialogProps) {
	return (
		<DialogPrimitive.Root
			open={open}
			defaultOpen={defaultOpen}
			onOpenChange={onOpenChange}
			disablePointerDismissal={persistent}
		>
			{trigger ? <DialogPrimitive.Trigger render={trigger} /> : null}
			<DialogPrimitive.Portal>
				<DialogPrimitive.Backdrop className={backdropClass} />
				<DialogPrimitive.Popup className={cn(dialogPopupClass, widths[size], className)}>
					<ModalLayout parts={DialogPrimitive} {...content} />
				</DialogPrimitive.Popup>
			</DialogPrimitive.Portal>
		</DialogPrimitive.Root>
	);
}

export function DialogClose({ children = "Cancel", ...props }: ButtonProps) {
	return <DialogPrimitive.Close render={<Button variant="ghost" {...props} />}>{children}</DialogPrimitive.Close>;
}
