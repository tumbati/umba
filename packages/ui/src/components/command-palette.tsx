"use client";

import { Autocomplete } from "@base-ui/react/autocomplete";
import { Dialog } from "@base-ui/react/dialog";
import { Search } from "lucide-react";
import { type ReactElement, type ReactNode, useEffect, useMemo, useState } from "react";
import { cn } from "./cn";
import { Kbd } from "./kbd";
import { backdropClass, optionClass, optionGroupLabel, trayPanelClass } from "./styles";

export interface Command {
	id: string;
	label: string;
	icon?: ReactNode;
	shortcut?: string;
	/** Other words that find this command. */
	keywords?: string[];
	onSelect: () => void;
}

export interface CommandGroup {
	label: string;
	items: Command[];
}

function finds(command: Command, query: string): boolean {
	const text = [command.label, ...(command.keywords ?? [])].join(" ").toLowerCase();

	return query
		.toLowerCase()
		.split(/\s+/)
		.every((word) => text.includes(word));
}

/** Opens with the given key held together with Ctrl or Command. */
export function CommandPalette({
	groups,
	open,
	onOpenChange,
	trigger,
	hotkey = "k",
	placeholder = "Search or run a command",
}: {
	groups: readonly CommandGroup[];
	open?: boolean;
	onOpenChange?: (open: boolean) => void;
	trigger?: ReactElement;
	hotkey?: string;
	placeholder?: string;
}) {
	const [ownOpen, setOwnOpen] = useState(false);
	const [query, setQuery] = useState("");
	const isOpen = open ?? ownOpen;

	function change(next: boolean) {
		setQuery("");
		setOwnOpen(next);
		onOpenChange?.(next);
	}

	useEffect(() => {
		function press(event: KeyboardEvent) {
			if ((event.metaKey || event.ctrlKey) && !event.shiftKey && !event.altKey && event.key.toLowerCase() === hotkey) {
				event.preventDefault();
				change(!isOpen);
			}
		}

		document.addEventListener("keydown", press);
		return () => document.removeEventListener("keydown", press);
	});

	const shown = useMemo(
		() =>
			groups
				.map((group) => ({ ...group, items: group.items.filter((item) => finds(item, query.trim())) }))
				.filter((group) => group.items.length > 0),
		[groups, query],
	);

	return (
		<Dialog.Root open={isOpen} onOpenChange={change}>
			{trigger ? <Dialog.Trigger render={trigger} /> : null}
			<Dialog.Portal>
				<Dialog.Backdrop className={backdropClass} />
				<Dialog.Popup
					aria-label="Command palette"
					className={cn(
						"fixed top-[12dvh] left-1/2 z-50 flex max-h-[min(28rem,76dvh)] w-[min(38rem,calc(100vw-2rem))] -translate-x-1/2 flex-col rounded-2xl bg-surface shadow-modal outline-none",
						"transition-[opacity,scale] duration-150 ease-soft data-ending-style:scale-[0.98] data-ending-style:opacity-0 data-starting-style:scale-[0.98] data-starting-style:opacity-0",
					)}
				>
					<Autocomplete.Root
						inline
						open
						items={shown}
						filter={null}
						value={query}
						onValueChange={setQuery}
						autoHighlight="always"
						keepHighlight
						itemToStringValue={(command: Command) => command.label}
					>
						<div className="flex items-center gap-2.5 px-4 py-3">
							<Search aria-hidden="true" className="size-4 shrink-0 text-muted-foreground" />
							<Autocomplete.Input
								aria-label={placeholder}
								placeholder={placeholder}
								className="h-6 min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-muted-foreground pointer-coarse:text-base"
							/>
							<Kbd>Esc</Kbd>
						</div>
						<div className={cn(trayPanelClass, "min-h-0 overflow-y-auto overscroll-contain p-1.5")}>
							<Autocomplete.Empty className="px-3 py-10 text-center text-ui text-muted-foreground empty:hidden">
								No commands match your search.
							</Autocomplete.Empty>
							<Autocomplete.List aria-label="Commands">
								{(group: CommandGroup) => (
									<Autocomplete.Group key={group.label} items={group.items}>
										<Autocomplete.GroupLabel className={optionGroupLabel}>{group.label}</Autocomplete.GroupLabel>
										<Autocomplete.Collection>
											{(command: Command) => (
												<Autocomplete.Item
													key={command.id}
													value={command}
													className={cn(optionClass, "py-2")}
													onClick={() => {
														change(false);
														command.onSelect();
													}}
												>
													{command.icon ? (
														<span className="flex text-muted-foreground">{command.icon}</span>
													) : null}
													<span className="min-w-0 flex-1 truncate">{command.label}</span>
													{command.shortcut ? <Kbd>{command.shortcut}</Kbd> : null}
												</Autocomplete.Item>
											)}
										</Autocomplete.Collection>
									</Autocomplete.Group>
								)}
							</Autocomplete.List>
						</div>
					</Autocomplete.Root>
				</Dialog.Popup>
			</Dialog.Portal>
		</Dialog.Root>
	);
}
