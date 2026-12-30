"use client";

import { Menu as MenuIcon } from "lucide-react";
import { cloneElement, type ReactElement, type ReactNode, useState } from "react";
import { IconButton } from "./button";
import { cn } from "./cn";
import { Sheet } from "./sheet";
import { focusRing } from "./styles";

export interface NavItem {
	label: string;
	icon?: ReactNode;
	/** The link this item follows, such as a router link. */
	render: ReactElement<Record<string, unknown>>;
	active?: boolean;
	badge?: ReactNode;
}

export interface NavSection {
	label?: string;
	items: readonly NavItem[];
}

export function SideNav({
	label = "Main",
	sections,
	onNavigate,
	className,
}: {
	label?: string;
	sections: readonly NavSection[];
	onNavigate?: () => void;
	className?: string;
}) {
	return (
		<nav aria-label={label} className={cn("grid content-start gap-5", className)}>
			{sections.map((section, index) => (
				<div key={section.label ?? index} className="grid gap-0.5">
					{section.label ? (
						<p className="px-2.5 pb-1 text-xs font-medium text-muted-foreground">{section.label}</p>
					) : null}
					{section.items.map(({ label: name, icon, render, active, badge }) =>
						cloneElement(
							render,
							{
								key: name,
								onClick: onNavigate,
								"aria-current": active ? "page" : undefined,
								className: cn(
									"flex h-8 items-center gap-2.5 rounded-lg px-2.5 text-ui font-medium text-muted-foreground transition-colors pointer-coarse:h-11",
									"hover:bg-accent hover:text-foreground aria-[current=page]:bg-card aria-[current=page]:text-foreground aria-[current=page]:shadow-raised",
									"[&_svg:not([class*='size-'])]:size-4 [&_svg]:shrink-0 aria-[current=page]:[&_svg]:text-selected",
									focusRing,
								),
							},
							icon,
							<span className="min-w-0 flex-1 truncate">{name}</span>,
							badge,
						),
					)}
				</div>
			))}
		</nav>
	);
}

/** The frame around an application. The navigation moves into a sheet on narrow screens. */
export function AppShell({
	brand,
	nav,
	sidebarFooter,
	header,
	children,
	className,
}: {
	brand: ReactNode;
	nav: readonly NavSection[];
	sidebarFooter?: ReactNode;
	header?: ReactNode;
	children: ReactNode;
	className?: string;
}) {
	const [open, setOpen] = useState(false);

	return (
		<div className={cn("min-h-dvh bg-surface lg:grid lg:grid-cols-[15rem_minmax(0,1fr)]", className)}>
			<a
				href="#main"
				className="sr-only z-70 rounded-lg bg-primary px-3 py-2 text-ui text-primary-foreground focus:not-sr-only focus:fixed focus:top-2 focus:left-2"
			>
				Skip to content
			</a>
			<aside className="sticky top-0 hidden h-dvh flex-col gap-4 p-3 pr-1 lg:flex">
				<div className="flex h-9 items-center px-2.5">{brand}</div>
				<SideNav sections={nav} className="min-h-0 flex-1 overflow-y-auto p-px" />
				{sidebarFooter}
			</aside>
			<div className="flex min-w-0 flex-col lg:p-2">
				<div className="flex min-w-0 flex-1 flex-col bg-background shadow-raised lg:rounded-2xl">
					<header className="sticky top-0 z-20 flex h-13 shrink-0 items-center gap-3 border-b bg-background px-4 lg:rounded-t-2xl">
						<Sheet
							side="left"
							title={brand}
							open={open}
							onOpenChange={setOpen}
							footer={sidebarFooter}
							trigger={
								<IconButton label="Open the navigation" className="-ml-2 lg:hidden">
									<MenuIcon aria-hidden="true" />
								</IconButton>
							}
						>
							<SideNav sections={nav} onNavigate={() => setOpen(false)} />
						</Sheet>
						<div className="flex min-w-0 flex-1 items-center justify-between gap-3">{header}</div>
					</header>
					<main id="main" className="min-w-0 flex-1 p-4 sm:p-6 lg:p-8">
						{children}
					</main>
				</div>
			</div>
		</div>
	);
}
