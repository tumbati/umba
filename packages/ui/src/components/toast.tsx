"use client";

import { Toast } from "@base-ui/react/toast";
import { CircleAlert, CircleCheck, Info, TriangleAlert, X } from "lucide-react";
import type { ReactNode } from "react";
import { buttonClass, IconButton } from "./button";
import { cn } from "./cn";
import { Spinner } from "./spinner";

type ToastType = "neutral" | "success" | "error" | "warning" | "info" | "loading";

export interface ToastOptions {
	description?: ReactNode;
	action?: { label: string; onClick: () => void };
	/** Milliseconds before it closes. Zero keeps it open. */
	duration?: number;
	/** Reusing an id replaces the toast that holds it. */
	id?: string;
}

const manager = Toast.createToastManager();

const marks: Record<ToastType, ReactNode> = {
	neutral: null,
	success: <CircleCheck aria-hidden="true" className="size-4.5 text-success" />,
	error: <CircleAlert aria-hidden="true" className="size-4.5 text-destructive" />,
	warning: <TriangleAlert aria-hidden="true" className="size-4.5 text-warning" />,
	info: <Info aria-hidden="true" className="size-4.5 text-info" />,
	loading: <Spinner className="size-4.5 text-muted-foreground" />,
};

function show(type: ToastType, title: ReactNode, { description, action, duration, id }: ToastOptions = {}): string {
	return manager.add({
		id,
		type,
		title,
		description,
		timeout: duration ?? (type === "loading" ? 0 : undefined),
		priority: type === "error" ? "high" : "low",
		actionProps: action ? { children: action.label, onClick: action.onClick } : undefined,
	});
}

const kind = (type: ToastType) => (title: ReactNode, options?: ToastOptions) => show(type, title, options);

export const toast = Object.assign(kind("neutral"), {
	success: kind("success"),
	error: kind("error"),
	warning: kind("warning"),
	info: kind("info"),
	loading: kind("loading"),
	dismiss: (id: string) => manager.close(id),
	promise<Value>(
		promise: Promise<Value>,
		messages: { loading: string; success: string | ((value: Value) => string); error: string | ((error: unknown) => string) },
	): Promise<Value> {
		const say = <Input,>(message: string | ((input: Input) => string), input: Input) =>
			typeof message === "function" ? message(input) : message;

		return manager.promise(promise, {
			loading: { type: "loading", title: messages.loading },
			success: (value: Value) => ({ type: "success", title: say(messages.success, value) }),
			error: (error: unknown) => ({ type: "error", title: say(messages.error, error) }),
		});
	},
});

/** Mounted once, near the root of an application. */
export function Toaster({ limit = 3 }: { limit?: number }) {
	return (
		<Toast.Provider toastManager={manager} limit={limit}>
			<Toast.Portal>
				<Toast.Viewport className="fixed inset-x-4 bottom-4 z-70 outline-none sm:inset-x-auto sm:right-6 sm:bottom-6 sm:w-90">
					<ToastList />
				</Toast.Viewport>
			</Toast.Portal>
		</Toast.Provider>
	);
}

const stackClass = cn(
	"[--gap:0.625rem] [--peek:0.625rem] [--scale:calc(max(0,1-(var(--toast-index)*0.06)))] [--shrink:calc(1-var(--scale))]",
	"[--height:var(--toast-frontmost-height,var(--toast-height))] [--offset:calc(var(--toast-offset-y)*-1+var(--toast-index)*var(--gap)*-1+var(--toast-swipe-movement-y))]",
	"absolute right-0 bottom-0 z-[calc(1000-var(--toast-index))] h-(--height) w-full origin-bottom data-expanded:h-(--toast-height)",
	"[transform:translateX(var(--toast-swipe-movement-x))_translateY(calc(var(--toast-swipe-movement-y)-(var(--toast-index)*var(--peek))-(var(--shrink)*var(--height))))_scale(var(--scale))]",
	"data-expanded:[transform:translateX(var(--toast-swipe-movement-x))_translateY(var(--offset))]",
	"[transition:transform_0.4s_var(--ease-out-soft),opacity_0.3s,height_0.15s] data-swiping:[transition:none]",
	"after:absolute after:top-full after:left-0 after:h-[calc(var(--gap)+1px)] after:w-full after:content-['']",
	"data-limited:opacity-0 data-starting-style:opacity-0 data-ending-style:opacity-0 data-starting-style:[transform:translateY(120%)]",
	"[&[data-ending-style]:not([data-limited]):not([data-swipe-direction])]:[transform:translateY(120%)]",
	"data-ending-style:data-[swipe-direction=right]:[transform:translateX(calc(var(--toast-swipe-movement-x)+120%))_translateY(var(--offset))]",
	"data-ending-style:data-[swipe-direction=down]:[transform:translateY(calc(var(--toast-swipe-movement-y)+120%))]",
);

function ToastList() {
	const { toasts } = Toast.useToastManager();

	return toasts.map((item) => (
		<Toast.Root
			key={item.id}
			toast={item}
			className={cn(stackClass, "rounded-xl bg-popover text-popover-foreground shadow-floating select-none")}
		>
			<Toast.Content className="flex items-start gap-3 overflow-hidden p-3.5 pr-10 transition-opacity duration-200 data-behind:opacity-0 data-expanded:opacity-100">
				{marks[item.type as ToastType] ? (
					<span className="mt-px flex shrink-0">{marks[item.type as ToastType]}</span>
				) : null}
				<div className="grid min-w-0 flex-1 gap-0.5">
					<Toast.Title className="text-ui font-medium" />
					<Toast.Description className="text-ui text-muted-foreground" />
					{item.actionProps ? (
						<Toast.Action className={cn(buttonClass({ size: "sm" }), "mt-2 justify-self-start")} />
					) : null}
				</div>
				<Toast.Close
					render={
						<IconButton size="sm" label="Dismiss" className="absolute top-2 right-2">
							<X aria-hidden="true" />
						</IconButton>
					}
				/>
			</Toast.Content>
		</Toast.Root>
	));
}
