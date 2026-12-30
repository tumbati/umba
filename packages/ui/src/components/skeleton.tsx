import type { ComponentProps } from "react";
import { cn } from "./cn";

export function Skeleton({ className, ...props }: ComponentProps<"div">) {
	return <div aria-hidden="true" className={cn("h-4 animate-shimmer rounded-md bg-muted", className)} {...props} />;
}

const widths = ["w-full", "w-11/12", "w-4/5", "w-2/3"];

export function SkeletonText({ lines = 3, label = "Loading" }: { lines?: number; label?: string }) {
	return (
		<div role="status" className="grid gap-2.5">
			<span className="sr-only">{label}</span>
			{Array.from({ length: lines }, (_, index) => (
				<Skeleton key={index} className={widths[index % widths.length]} />
			))}
		</div>
	);
}
