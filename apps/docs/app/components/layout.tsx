import { Separator, Sidebar, SidebarFooter, SidebarHeader, SidebarInset, SidebarProvider, SidebarTrigger } from "@tumbati/tola-ui";
import Link from "next/link";
import type * as React from "react";

import { ThemeToggle } from "../theme-toggle";
import { ComponentsNav } from "./components-nav";
import { navGroups } from "./nav-data";

export default function ComponentsLayout({ children }: { children: React.ReactNode }) {
	return (
		<SidebarProvider>
			<Sidebar>
				<SidebarHeader className="px-2 py-3">
					<Link href="/" className="flex items-center gap-2 px-1 font-semibold tracking-tight">
						<span className="flex size-6 items-center justify-center rounded-md bg-primary text-primary-foreground text-xs">
							T
						</span>
						Tola
					</Link>
				</SidebarHeader>
				<ComponentsNav groups={navGroups} />
				<SidebarFooter className="px-3 py-2 text-muted-foreground text-xs">
					{navGroups.flatMap((g) => g.items).length} components
				</SidebarFooter>
			</Sidebar>
			<SidebarInset>
				<header className="flex h-14 shrink-0 items-center justify-between gap-2 border-b px-4">
					<div className="flex items-center gap-2">
						<SidebarTrigger />
						<Separator orientation="vertical" className="h-4" />
						<span className="text-muted-foreground text-sm">Components</span>
					</div>
					<ThemeToggle />
				</header>
				<main className="flex-1 overflow-y-auto p-8">
					<div className="mx-auto w-full max-w-3xl">{children}</div>
				</main>
			</SidebarInset>
		</SidebarProvider>
	);
}
