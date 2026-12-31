import type { ReactNode } from "react";
import { type Crumb, Breadcrumbs } from "./breadcrumbs";
import { cn } from "./cn";

export function PageHeader({
	title,
	description,
	breadcrumbs,
	badge,
	actions,
	className,
}: {
	title: ReactNode;
	description?: ReactNode;
	breadcrumbs?: Crumb[];
	badge?: ReactNode;
	actions?: ReactNode;
	className?: string;
}) {
	return (
		<header className={cn("grid gap-2", className)}>
			{breadcrumbs ? <Breadcrumbs items={breadcrumbs} className="-ml-1" /> : null}
			<div className="flex flex-wrap items-start justify-between gap-x-6 gap-y-3">
				<div className="grid min-w-0 gap-1">
					<div className="flex flex-wrap items-center gap-2.5">
						<h1 className="text-2xl font-semibold tracking-[-0.04em] text-balance">{title}</h1>
						{badge}
					</div>
					{description ? <p className="max-w-2xl text-sm text-pretty text-muted-foreground">{description}</p> : null}
				</div>
				{actions ? <div className="flex flex-wrap items-center gap-2">{actions}</div> : null}
			</div>
		</header>
	);
}
