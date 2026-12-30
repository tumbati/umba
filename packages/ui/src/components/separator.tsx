"use client";

import { Separator as SeparatorPrimitive } from "@base-ui/react/separator";
import type { ReactNode } from "react";
import { cn } from "./cn";

export function Separator({
	orientation = "horizontal",
	label,
	className,
}: {
	orientation?: "horizontal" | "vertical";
	label?: ReactNode;
	className?: string;
}) {
	const line = (
		<SeparatorPrimitive
			orientation={orientation}
			className={cn(
				"shrink-0 bg-border",
				orientation === "horizontal" ? "h-px w-full" : "w-px self-stretch",
				label ? "w-auto flex-1" : className,
			)}
		/>
	);

	return label ? (
		<div className={cn("flex items-center gap-3 text-xs text-muted-foreground", className)}>
			{line}
			{label}
			{line}
		</div>
	) : (
		line
	);
}
