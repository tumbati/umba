import type { ComponentProps } from "react";
import { cn } from "./cn";

/** Styles plain HTML inside it, such as rendered markdown. */
export function Typeset({
	size = "md",
	className,
	...props
}: ComponentProps<"div"> & {
	size?: "sm" | "md" | "lg";
}) {
	return <div data-size={size} className={cn("typeset", className)} {...props} />;
}
