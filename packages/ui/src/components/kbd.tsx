import type { ComponentProps } from "react";
import { cn } from "./cn";

export function Kbd({ className, ...props }: ComponentProps<"kbd">) {
	return (
		<kbd
			className={cn(
				"inline-flex h-5 min-w-5 items-center justify-center rounded-sm bg-card px-1.5 font-sans text-[0.6875rem] font-medium text-muted-foreground shadow-raised",
				className,
			)}
			{...props}
		/>
	);
}
