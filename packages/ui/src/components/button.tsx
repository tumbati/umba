"use client";

import { useRender } from "@base-ui/react/use-render";
import { type ComponentProps, type ReactNode } from "react";
import { cn } from "./cn";
import { Spinner } from "./spinner";
import { focusRing } from "./styles";

export type ButtonVariant = "primary" | "secondary" | "ghost" | "danger" | "danger-solid";
export type ButtonSize = "sm" | "md" | "lg";

const variants: Record<ButtonVariant, string> = {
	primary: "bg-primary text-primary-foreground shadow-solid hover:bg-primary-hover data-popup-open:bg-primary-hover",
	secondary: "bg-card text-card-foreground shadow-raised hover:bg-accent data-popup-open:bg-accent",
	ghost: "text-muted-foreground hover:bg-accent hover:text-foreground data-popup-open:bg-accent data-popup-open:text-foreground",
	danger: "bg-card text-destructive shadow-raised hover:bg-destructive-muted data-popup-open:bg-destructive-muted",
	"danger-solid": "bg-destructive-solid text-destructive-foreground shadow-solid hover:bg-destructive-solid/90",
};

const sizes: Record<ButtonSize, string> = {
	sm: "h-7 gap-1.5 rounded-md px-2.5 text-ui pointer-coarse:h-9 [&_svg:not([class*='size-'])]:size-3.5",
	md: "h-9 gap-1.5 rounded-lg px-3 text-sm pointer-coarse:h-11 [&_svg:not([class*='size-'])]:size-4",
	lg: "h-11 gap-2 rounded-lg px-4.5 text-base [&_svg:not([class*='size-'])]:size-4.5",
};

const iconSizes: Record<ButtonSize, string> = {
	sm: "w-7 px-0 pointer-coarse:w-9",
	md: "w-9 px-0 pointer-coarse:w-11",
	lg: "w-11 px-0",
};

export function buttonClass({
	variant = "secondary",
	size = "md",
	iconOnly = false,
}: {
	variant?: ButtonVariant;
	size?: ButtonSize;
	iconOnly?: boolean;
} = {}): string {
	return cn(
		"relative inline-flex shrink-0 items-center justify-center font-medium whitespace-nowrap select-none",
		"transition-[background-color,color,box-shadow,scale] duration-150 active:scale-[0.98]",
		"disabled:pointer-events-none disabled:opacity-50 aria-disabled:pointer-events-none aria-disabled:opacity-50",
		"aria-busy:[&>svg:not([data-spinner])]:hidden [&_svg]:pointer-events-none [&_svg]:shrink-0",
		focusRing,
		variants[variant],
		sizes[size],
		iconOnly && iconSizes[size],
	);
}

export type ButtonProps = Omit<ComponentProps<"button">, "children"> & {
	variant?: ButtonVariant;
	size?: ButtonSize;
	loading?: boolean;
	/** The element to draw instead of a button, such as a router link. */
	render?: useRender.RenderProp;
	children?: ReactNode;
};

function useButton(
	{ variant, size, loading = false, render, className, children, disabled, type, ...rest }: ButtonProps,
	iconOnly: boolean,
) {
	const native = render === undefined;
	const inactive = disabled || loading;

	return useRender({
		defaultTagName: "button",
		render,
		props: {
			...rest,
			...(native ? { type: type ?? "button", disabled: inactive } : { "aria-disabled": inactive || undefined }),
			"aria-busy": loading || undefined,
			className: cn(buttonClass({ variant, size, iconOnly }), className),
			children: (
				<>
					{loading ? <Spinner /> : null}
					{children}
				</>
			),
		},
	});
}

export function Button(props: ButtonProps) {
	return useButton(props, false);
}

/** `label` is the accessible name and the browser tooltip. */
export function IconButton({ label, variant = "ghost", ...props }: ButtonProps & { label: string }) {
	return useButton({ "aria-label": label, title: label, variant, ...props }, true);
}

export function ButtonGroup({ className, ...props }: ComponentProps<"div">) {
	return (
		<div
			role="group"
			className={cn(
				"inline-flex -space-x-px rounded-lg shadow-raised *:rounded-none *:shadow-none *:focus-visible:z-10",
				"[&>*:first-child]:rounded-l-lg [&>*:last-child]:rounded-r-lg [&>*+*]:border-l",
				className,
			)}
			{...props}
		/>
	);
}
