import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList, CommandSeparator, CommandShortcut } from "@tumbati/tola-ui";
import { CalendarIcon, SearchIcon, SettingsIcon, SmileIcon } from "lucide-react";

import { Demo, DemoSection } from "../demo";

export default function CommandPage() {
	return (
		<Demo title="Command" description="A searchable command list, the building block behind command palettes.">
			<DemoSection label="Default" className="rounded-lg border border-border bg-card p-0">
				<Command className="w-full max-w-sm">
					<CommandInput placeholder="Type a command or search…" />
					<CommandList>
						<CommandEmpty>No results found.</CommandEmpty>
						<CommandGroup heading="Suggestions">
							<CommandItem>
								<CalendarIcon />
								Calendar
							</CommandItem>
							<CommandItem>
								<SmileIcon />
								Search Emoji
							</CommandItem>
						</CommandGroup>
						<CommandSeparator />
						<CommandGroup heading="Settings">
							<CommandItem>
								<SettingsIcon />
								Settings
								<CommandShortcut>⌘S</CommandShortcut>
							</CommandItem>
							<CommandItem>
								<SearchIcon />
								Search
							</CommandItem>
						</CommandGroup>
					</CommandList>
				</Command>
			</DemoSection>
		</Demo>
	);
}
