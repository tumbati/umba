import {
	Sidebar,
	SidebarContent,
	SidebarGroup,
	SidebarGroupContent,
	SidebarGroupLabel,
	SidebarHeader,
	SidebarInset,
	SidebarMenu,
	SidebarMenuButton,
	SidebarMenuItem,
	SidebarProvider,
	SidebarTrigger,
} from "@tumbati/tola-ui";
import { HomeIcon, SettingsIcon, UsersIcon } from "lucide-react";

import { Demo, DemoSection } from "../demo";

export default function SidebarPage() {
	return (
		<Demo
			title="Sidebar"
			description="A composable app sidebar with collapse, mobile sheet fallback, and keyboard shortcut (⌘B). This very page's navigation is built from it."
		>
			<DemoSection label="Self-contained example" className="h-72 overflow-hidden rounded-lg border border-border p-0">
				<SidebarProvider className="h-full min-h-0">
					<Sidebar collapsible="none" className="border-r">
						<SidebarHeader className="px-2 py-3 font-medium text-sm">Workspace</SidebarHeader>
						<SidebarContent>
							<SidebarGroup>
								<SidebarGroupLabel>General</SidebarGroupLabel>
								<SidebarGroupContent>
									<SidebarMenu>
										<SidebarMenuItem>
											<SidebarMenuButton isActive>
												<HomeIcon />
												Home
											</SidebarMenuButton>
										</SidebarMenuItem>
										<SidebarMenuItem>
											<SidebarMenuButton>
												<UsersIcon />
												Team
											</SidebarMenuButton>
										</SidebarMenuItem>
										<SidebarMenuItem>
											<SidebarMenuButton>
												<SettingsIcon />
												Settings
											</SidebarMenuButton>
										</SidebarMenuItem>
									</SidebarMenu>
								</SidebarGroupContent>
							</SidebarGroup>
						</SidebarContent>
					</Sidebar>
					<SidebarInset className="flex items-center gap-2 p-4 text-muted-foreground text-sm">
						<SidebarTrigger />
						Main content area
					</SidebarInset>
				</SidebarProvider>
			</DemoSection>
		</Demo>
	);
}
