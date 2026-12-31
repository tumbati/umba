import type { ComponentProps, ReactNode } from "react";
import { cn } from "./cn";
import { panelClass, trayClass, trayPanelClass } from "./styles";

/** A plain card is one panel. Giving it a title, actions or a footer sets the panel in a tray. */
export function Card({
	title,
	description,
	actions,
	footer,
	flush = false,
	className,
	children,
	...rest
}: Omit<ComponentProps<"section">, "title"> & {
	title?: ReactNode;
	description?: ReactNode;
	actions?: ReactNode;
	footer?: ReactNode;
	/** Removes the padding, for a table or list that reaches the edges. */
	flush?: boolean;
}) {
	const hasHeader = Boolean(title || description || actions);

	if (!hasHeader && !footer) {
		return (
			<section className={cn(panelClass, "min-w-0 rounded-xl", !flush && "p-4", flush && "overflow-hidden", className)} {...rest}>
				{children}
			</section>
		);
	}

	return (
		<section className={cn(trayClass, "flex min-w-0 flex-col rounded-xl", className)} {...rest}>
			{hasHeader ? (
				<header className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 px-4 py-2.5">
					<div className="grid min-w-0 gap-0.5">
						{title ? <h2 className="text-sm font-semibold tracking-tight">{title}</h2> : null}
						{description ? <p className="text-ui text-muted-foreground">{description}</p> : null}
					</div>
					{actions ? <div className="flex items-center gap-2">{actions}</div> : null}
				</header>
			) : null}
			<div
				className={cn(
					trayPanelClass,
					"flex-1",
					flush ? "overflow-hidden" : "p-4",
				)}
			>
				{children}
			</div>
			{footer ? (
				<footer className="flex flex-wrap items-center justify-between gap-2 px-4 py-2.5 text-ui text-muted-foreground">
					{footer}
				</footer>
			) : null}
		</section>
	);
}
