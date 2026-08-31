import type * as React from "react";

import { cn } from "../../lib/utils";

export interface PageHeaderProps extends Omit<React.ComponentProps<"div">, "title"> {
	title: React.ReactNode;
	description?: React.ReactNode;
	/** Buttons and menus for the page, right-aligned and wrapping under the title on narrow screens. */
	actions?: React.ReactNode;
}

function PageHeader({ title, description, actions, className, ...props }: PageHeaderProps) {
	return (
		<div className={cn("flex flex-wrap items-start justify-between gap-3", className)} {...props}>
			<div className="min-w-0">
				<h1 className="truncate text-xl font-semibold tracking-tight">{title}</h1>
				{description !== undefined && <p className="text-sm text-muted-foreground">{description}</p>}
			</div>
			{actions !== undefined && <div className="flex flex-wrap items-center gap-2">{actions}</div>}
		</div>
	);
}

export { PageHeader };
