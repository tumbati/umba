import type { ComponentProps, ReactNode } from "react";
import { cn } from "./cn";
import { type Tone, toneFill, toneSoft } from "./styles";

export function Badge({
	tone = "neutral",
	dot = false,
	icon,
	className,
	children,
	...rest
}: ComponentProps<"span"> & { tone?: Tone; dot?: boolean; icon?: ReactNode }) {
	return (
		<span
			className={cn(
				"inline-flex h-5.5 w-fit shrink-0 items-center gap-1.5 rounded-full px-2 text-xs font-medium whitespace-nowrap [&_svg:not([class*='size-'])]:size-3",
				toneSoft[tone],
				className,
			)}
			{...rest}
		>
			{dot ? <span aria-hidden="true" className={cn("size-1.5 rounded-full", toneFill[tone])} /> : null}
			{icon}
			{children}
		</span>
	);
}
