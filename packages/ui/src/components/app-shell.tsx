"use client";

import { Menu as MenuIcon } from "lucide-react";
import { cloneElement, type ReactElement, type ReactNode, useEffect, useRef, useState } from "react";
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

function revealCurrent(nav: HTMLElement) {
	const current = nav.querySelector('[aria-current="page"]')?.getBoundingClientRect();
	const frame = nav.getBoundingClientRect();

	if (current && (current.top < frame.top || current.bottom > frame.bottom)) {
		nav.scrollTop += current.top - frame.top - (frame.height - current.height) / 2;
	}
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
	const nav = useRef<HTMLElement>(null);
	const active = sections.flatMap(({ items }) => items).find((item) => item.active)?.label;

	useEffect(() => {
		if (nav.current) {
			revealCurrent(nav.current);
		}
	}, [active]);

	return (
		<nav ref={nav} aria-label={label} className={cn("grid content-start gap-5", className)}>
			{sections.map((section, index) => (
				<div key={section.label ?? index} className="grid gap-0.5">
					{section.label ? (
						<p className="px-2.5 pb-1.5 text-ui font-medium text-foreground">{section.label}</p>
					) : null}
					{section.items.map(({ label: name, icon, render, active, badge }) =>
						cloneElement(
							render,
							{
								key: name,
								onClick: onNavigate,
								"aria-current": active ? "page" : undefined,
								className: cn(
									"flex h-8 items-center gap-2.5 rounded-lg px-2.5 text-ui text-muted-foreground transition-colors pointer-coarse:h-11",
									"hover:bg-accent hover:text-foreground aria-[current=page]:bg-accent aria-[current=page]:text-foreground",
									"[&_svg:not([class*='size-'])]:size-4 [&_svg]:shrink-0",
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
	navLabel,
	sidebarFooter,
	header,
	flush = false,
	embedded = false,
	children,
	className,
}: {
	brand: ReactNode;
	nav: readonly NavSection[];
	navLabel?: string;
	sidebarFooter?: ReactNode;
	header?: ReactNode;
	/** Removes the padding, for a page divided by lines that reach the edges. */
	flush?: boolean;
	/** Leaves out the page landmarks, for a preview inside another page. */
	embedded?: boolean;
	children: ReactNode;
	className?: string;
}) {
	const [open, setOpen] = useState(false);
	const Main = embedded ? "div" : "main";
	const Side = embedded ? "div" : "aside";
	const Header = embedded ? "div" : "header";

	return (
		<div className={cn("min-h-dvh bg-background lg:grid lg:grid-cols-[16rem_minmax(0,1fr)]", className)}>
			{embedded ? null : (
				<a
					href="#main"
					className="sr-only z-70 rounded-lg bg-primary px-3 py-2 text-ui text-primary-foreground focus:not-sr-only focus:fixed focus:top-2 focus:left-2"
				>
					Skip to content
				</a>
			)}
			<Side className="sticky top-0 hidden h-dvh flex-col border-r lg:flex">
				<div className="flex h-14 shrink-0 items-center border-b px-5">{brand}</div>
				<SideNav label={navLabel} sections={nav} className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-3 py-5 [scrollbar-width:thin]" />
				{sidebarFooter ? <div className="border-t p-3">{sidebarFooter}</div> : null}
			</Side>
			<div className="flex min-w-0 flex-col">
				<Header className="sticky top-0 z-20 flex h-14 shrink-0 items-center gap-3 border-b bg-background px-4 sm:px-6">
					<Sheet
						side="left"
						title={brand}
						open={open}
						onOpenChange={setOpen}
						footer={sidebarFooter}
						trigger={
							<IconButton label="Open navigation" className="-ml-2 lg:hidden">
								<MenuIcon aria-hidden="true" />
							</IconButton>
						}
					>
						<SideNav label={navLabel} sections={nav} onNavigate={() => setOpen(false)} />
					</Sheet>
					<div className="flex min-w-0 flex-1 items-center justify-between gap-3">{header}</div>
				</Header>
				<Main id={embedded ? undefined : "main"} className={cn("min-w-0 flex-1", !flush && "p-4 sm:p-6 lg:p-8")}>
					{children}
				</Main>
			</div>
		</div>
	);
}
