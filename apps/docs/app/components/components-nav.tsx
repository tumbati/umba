"use client";

import {
	SidebarContent,
	SidebarGroup,
	SidebarGroupContent,
	SidebarGroupLabel,
	SidebarMenu,
	SidebarMenuButton,
	SidebarMenuItem,
} from "@tumbati/tola-ui";
import Link from "next/link";
import { usePathname } from "next/navigation";

import type { NavGroup } from "./nav-data";

export function ComponentsNav({ groups }: { groups: NavGroup[] }) {
	const pathname = usePathname();

	return (
		<SidebarContent>
			{groups.map((group) => (
				<SidebarGroup key={group.title}>
					<SidebarGroupLabel>{group.title}</SidebarGroupLabel>
					<SidebarGroupContent>
						<SidebarMenu>
							{group.items.map((item) => {
								const href = `/components/${item.slug}`;
								return (
									<SidebarMenuItem key={item.slug}>
										<SidebarMenuButton isActive={pathname === href} render={<Link href={href} />}>
											{item.title}
										</SidebarMenuButton>
									</SidebarMenuItem>
								);
							})}
						</SidebarMenu>
					</SidebarGroupContent>
				</SidebarGroup>
			))}
		</SidebarContent>
	);
}
