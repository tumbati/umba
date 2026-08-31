import type * as React from "react";
import { cn } from "../../lib/utils";

export type ImageProps = React.ComponentProps<"img">;

/**
 * A thin `<img>` wrapper with lazy loading and async decoding by default. `alt` defaults to an empty
 * string so decorative images are valid; pass a real `alt` for meaningful ones.
 */
export function Image({ className, alt = "", loading = "lazy", decoding = "async", ...props }: ImageProps) {
	return <img alt={alt} loading={loading} decoding={decoding} className={cn(className)} {...props} />;
}
