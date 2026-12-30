"use client";

import { useRender } from "@base-ui/react/use-render";
import { ArrowUpRight } from "lucide-react";
import type { ComponentProps } from "react";
import { cn } from "./cn";
import { focusRing } from "./styles";

export function TextLink({
	render,
	external = false,
	className,
	children,
	...rest
}: ComponentProps<"a"> & {
	render?: useRender.RenderProp;
	external?: boolean;
}) {
	return useRender({
		defaultTagName: "a",
		render,
		props: {
			...(external ? { target: "_blank", rel: "noreferrer" } : {}),
			...rest,
			className: cn(
				"rounded-xs font-medium text-foreground underline decoration-border-strong underline-offset-4 transition-colors hover:decoration-foreground",
				focusRing,
				className,
			),
			children: (
				<>
					{children}
					{external ? (
						<>
							<ArrowUpRight aria-hidden="true" className="ml-0.5 inline size-3.5 text-muted-foreground" />
							<span className="sr-only"> (opens in a new tab)</span>
						</>
					) : null}
				</>
			),
		},
	});
}
