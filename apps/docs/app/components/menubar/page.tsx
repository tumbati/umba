import {
	Menubar,
	MenubarContent,
	MenubarItem,
	MenubarMenu,
	MenubarSeparator,
	MenubarShortcut,
	MenubarTrigger,
} from "@tumbati/tola-ui";

import { Demo, DemoSection } from "../demo";

export default function MenubarPage() {
	return (
		<Demo title="Menubar" description="A horizontal row of menus, like a desktop application's top bar.">
			<DemoSection label="Default">
				<Menubar>
					<MenubarMenu>
						<MenubarTrigger>File</MenubarTrigger>
						<MenubarContent>
							<MenubarItem>
								New tab
								<MenubarShortcut>⌘T</MenubarShortcut>
							</MenubarItem>
							<MenubarItem>New window</MenubarItem>
							<MenubarSeparator />
							<MenubarItem>Share</MenubarItem>
						</MenubarContent>
					</MenubarMenu>
					<MenubarMenu>
						<MenubarTrigger>Edit</MenubarTrigger>
						<MenubarContent>
							<MenubarItem>Undo</MenubarItem>
							<MenubarItem>Redo</MenubarItem>
						</MenubarContent>
					</MenubarMenu>
					<MenubarMenu>
						<MenubarTrigger>View</MenubarTrigger>
						<MenubarContent>
							<MenubarItem>Zoom in</MenubarItem>
							<MenubarItem>Zoom out</MenubarItem>
						</MenubarContent>
					</MenubarMenu>
				</Menubar>
			</DemoSection>
		</Demo>
	);
}
