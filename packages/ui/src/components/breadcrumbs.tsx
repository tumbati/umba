import { ChevronRight } from "lucide-react";
import { cloneElement, type ReactElement } from "react";
import { cn } from "./cn";
import { focusRing } from "./styles";

export interface Crumb {
	label: string;
	/** The link this crumb follows. The current page has none. */
	render?: ReactElement<Record<string, unknown>>;
}

export function Breadcrumbs({ items, className }: { items: Crumb[]; className?: string }) {
	return (
		<nav aria-label="Breadcrumb" className={cn("min-w-0", className)}>
			<ol className="flex items-center gap-1 text-ui text-muted-foreground">
				{items.map(({ label, render }, index) => {
					const current = index === items.length - 1;

					return (
						<li key={label} className={cn("flex min-w-0 items-center gap-1", !render && !current && "max-sm:hidden")}>
							{render ? (
								cloneElement(
									render,
									{ className: cn("-my-1 truncate rounded-sm px-1 py-1 transition-colors hover:text-foreground", focusRing) },
									label,
								)
							) : (
								<span
									aria-current={current ? "page" : undefined}
									className={cn("truncate px-1", current && "font-medium text-foreground")}
								>
									{label}
								</span>
							)}
							{current ? null : <ChevronRight aria-hidden="true" className="size-3.5 shrink-0 opacity-60" />}
						</li>
					);
				})}
			</ol>
		</nav>
	);
}
