import {
	Button,
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuItem,
	DropdownMenuLabel,
	DropdownMenuSeparator,
	DropdownMenuShortcut,
	DropdownMenuTrigger,
} from "@tumbati/tola-ui";

import { Demo, DemoSection } from "../demo";

export default function DropdownMenuPage() {
	return (
		<Demo title="Dropdown Menu" description="A menu of actions, anchored to a trigger.">
			<DemoSection label="Default">
				<DropdownMenu>
					<DropdownMenuTrigger render={<Button variant="outline" />}>Open menu</DropdownMenuTrigger>
					<DropdownMenuContent>
						<DropdownMenuLabel>My account</DropdownMenuLabel>
						<DropdownMenuSeparator />
						<DropdownMenuItem>
							Profile
							<DropdownMenuShortcut>⌘P</DropdownMenuShortcut>
						</DropdownMenuItem>
						<DropdownMenuItem>
							Billing
							<DropdownMenuShortcut>⌘B</DropdownMenuShortcut>
						</DropdownMenuItem>
						<DropdownMenuSeparator />
						<DropdownMenuItem variant="destructive">Log out</DropdownMenuItem>
					</DropdownMenuContent>
				</DropdownMenu>
			</DemoSection>
		</Demo>
	);
}
