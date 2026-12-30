import type { ReactNode } from "react";
import { cn } from "./cn";

export function EmptyState({
	icon,
	title,
	description,
	action,
	className,
}: {
	icon?: ReactNode;
	title: ReactNode;
	description?: ReactNode;
	action?: ReactNode;
	className?: string;
}) {
	return (
		<div className={cn("grid justify-items-center gap-1 px-6 py-14 text-center", className)}>
			{icon ? (
				<span className="mb-3 flex size-10 items-center justify-center rounded-xl bg-card text-muted-foreground shadow-raised [&_svg:not([class*='size-'])]:size-5">
					{icon}
				</span>
			) : null}
			<p className="text-sm font-semibold tracking-tight">{title}</p>
			{description ? <p className="max-w-sm text-ui text-pretty text-muted-foreground">{description}</p> : null}
			{action ? <div className="mt-4">{action}</div> : null}
		</div>
	);
}
