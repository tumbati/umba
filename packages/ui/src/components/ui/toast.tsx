"use client";

import { Toast as ToastPrimitive } from "@base-ui/react/toast";
import { CircleCheckIcon, InfoIcon, Loader2Icon, OctagonXIcon, TriangleAlertIcon, XIcon } from "lucide-react";
import type * as React from "react";
import { cn } from "../../lib/utils";

const manager = ToastPrimitive.createToastManager();

type ToastType = "success" | "error" | "warning" | "info" | "loading";

export interface ToastOptions {
	description?: React.ReactNode;
	timeout?: number;
	actionProps?: React.ComponentPropsWithoutRef<"button">;
}

const ICONS: Record<ToastType, React.ComponentType<{ className?: string }>> = {
	success: CircleCheckIcon,
	error: OctagonXIcon,
	warning: TriangleAlertIcon,
	info: InfoIcon,
	loading: Loader2Icon,
};

const TONES: Record<ToastType, string> = {
	success: "text-success",
	error: "text-destructive",
	warning: "text-warning",
	info: "text-primary",
	loading: "text-muted-foreground animate-spin",
};

/**
 * An error is worth reading, so it stays until dismissed. Everything else is an acknowledgement and
 * gets out of the way on its own.
 */
const TIMEOUTS: Record<ToastType, number> = {
	success: 4000,
	error: 0,
	warning: 8000,
	info: 5000,
	loading: 0,
};

function emit(type: ToastType) {
	return (title: React.ReactNode, options: ToastOptions = {}) =>
		manager.add({ title, type, timeout: options.timeout ?? TIMEOUTS[type], ...options });
}

export const toast = {
	add: manager.add,
	close: manager.close,
	update: manager.update,
	promise: manager.promise,
	success: emit("success"),
	error: emit("error"),
	warning: emit("warning"),
	info: emit("info"),
	loading: emit("loading"),
};

function ToastList() {
	const { toasts } = ToastPrimitive.useToastManager();

	return toasts.map((entry) => {
		const type = (entry.type ?? "info") as ToastType;
		const Icon = ICONS[type] ?? InfoIcon;

		return (
			<ToastPrimitive.Root
				key={entry.id}
				toast={entry}
				className={cn(
					"absolute right-0 bottom-0 left-auto z-[calc(1000-var(--toast-index))] w-[min(22rem,calc(100vw-2rem))]",
					"rounded-lg border bg-popover p-3 text-popover-foreground shadow-lg",
					"[transform:translateX(var(--toast-swipe-movement-x))_translateY(calc(var(--toast-swipe-movement-y)+min(var(--toast-index)*-10px,0px)))_scale(calc(max(0,1-(var(--toast-index)*0.08))))]",
					"transition-[transform,opacity] duration-200 ease-out",
					"data-ending-style:opacity-0 data-starting-style:opacity-0",
					"data-ending-style:[transform:translateY(150%)] data-starting-style:[transform:translateY(150%)]",
					"data-expanded:[transform:translateX(var(--toast-swipe-movement-x))_translateY(calc(var(--toast-offset-y)*-1+var(--toast-swipe-movement-y)+var(--toast-index)*-1rem))]",
				)}
			>
				<div className="flex items-start gap-2.5">
					<Icon className={cn("mt-0.5 size-4 shrink-0", TONES[type])} />
					<div className="flex min-w-0 flex-1 flex-col gap-0.5">
						<ToastPrimitive.Title className="font-medium text-sm leading-tight" />
						<ToastPrimitive.Description className="text-muted-foreground text-sm leading-snug" />
					</div>
					<ToastPrimitive.Close
						aria-label="Dismiss"
						className="-mr-1 -mt-1 rounded-md p-1 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
					>
						<XIcon className="size-3.5" />
					</ToastPrimitive.Close>
				</div>
			</ToastPrimitive.Root>
		);
	});
}

export interface ToasterProps {
	limit?: number;
	className?: string;
}

function Toaster({ limit = 4, className }: ToasterProps) {
	return (
		<ToastPrimitive.Provider toastManager={manager} limit={limit}>
			<ToastPrimitive.Portal>
				<ToastPrimitive.Viewport
					className={cn(
						"fixed right-4 bottom-4 z-[100] mx-auto flex w-[min(22rem,calc(100vw-2rem))] outline-none",
						className,
					)}
				>
					<ToastList />
				</ToastPrimitive.Viewport>
			</ToastPrimitive.Portal>
		</ToastPrimitive.Provider>
	);
}

export { Toaster };
