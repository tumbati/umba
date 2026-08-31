"use client";

import * as React from "react";
import { cn } from "../../lib/utils";
import { FLAG_MAP } from "./flags-map";

/**
 * A country flag from the bundled SVG set, keyed by ISO 3166-1 alpha-2 code. An unknown code
 * renders nothing rather than a broken image.
 */
function Flag({ code, className, alt, ...props }: React.ComponentProps<"img"> & { code: string }) {
	const [failed, setFailed] = React.useState(false);

	const normalized = code.trim().toLowerCase();
	const src = FLAG_MAP[normalized];
	if (!normalized || failed || !src) return null;

	return (
		<img
			src={src}
			alt={alt ?? ""}
			loading="lazy"
			decoding="async"
			onError={() => setFailed(true)}
			className={cn("h-3.5 w-5 shrink-0 rounded-[2px] object-cover", className)}
			{...props}
		/>
	);
}

export { Flag };
