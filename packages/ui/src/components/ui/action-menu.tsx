"use client";

import type { LucideIcon } from "lucide-react";
import type * as React from "react";
import {
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuGroup,
	DropdownMenuItem,
	DropdownMenuLabel,
	DropdownMenuSeparator,
	DropdownMenuShortcut,
	DropdownMenuTrigger,
} from "./dropdown-menu";

export type ActionMenuEntry =
	| {
			label: React.ReactNode;
			icon?: LucideIcon;
			onSelect?: () => void;
			disabled?: boolean;
			variant?: "default" | "destructive";
			shortcut?: string;
	  }
	| { separator: true }
	| { heading: React.ReactNode };

export interface ActionMenuProps
	extends Pick<React.ComponentProps<typeof DropdownMenuContent>, "align" | "side" | "sideOffset"> {
	/** The clickable element that opens the menu. Rendered as the trigger; its own children are kept. */
	trigger: React.ReactElement;
	items: ActionMenuEntry[];
	label?: React.ReactNode;
	contentClassName?: string;
}

/**
 * A dropdown menu built from a declarative list, so a caller passes a trigger and an array of entries
 * instead of hand-assembling the DropdownMenu primitives every time.
 */
export function ActionMenu({ trigger, items, label, contentClassName, align, side, sideOffset }: ActionMenuProps) {
	return (
		<DropdownMenu>
			<DropdownMenuTrigger render={trigger} />
			<DropdownMenuContent className={contentClassName} align={align} side={side} sideOffset={sideOffset}>
				{label != null && (
					<DropdownMenuGroup>
						<DropdownMenuLabel>{label}</DropdownMenuLabel>
					</DropdownMenuGroup>
				)}
				{items.map((entry, index) => {
					if ("separator" in entry) {
						return <DropdownMenuSeparator key={`sep-${index}`} />;
					}
					if ("heading" in entry) {
						return (
							<DropdownMenuGroup key={`head-${index}`}>
								<DropdownMenuLabel>{entry.heading}</DropdownMenuLabel>
							</DropdownMenuGroup>
						);
					}
					const Icon = entry.icon;
					return (
						<DropdownMenuItem
							key={`item-${index}`}
							variant={entry.variant}
							disabled={entry.disabled}
							onClick={entry.onSelect}
						>
							{Icon && <Icon />}
							{entry.label}
							{entry.shortcut && <DropdownMenuShortcut>{entry.shortcut}</DropdownMenuShortcut>}
						</DropdownMenuItem>
					);
				})}
			</DropdownMenuContent>
		</DropdownMenu>
	);
}
