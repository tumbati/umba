"use client";

import { ContextMenu as ContextMenuPrimitive } from "@base-ui/react/context-menu";
import { Menu as MenuPrimitive } from "@base-ui/react/menu";
import { Check, ChevronRight, Ellipsis } from "lucide-react";
import { Fragment, type ReactElement, type ReactNode, useState } from "react";
import { type ButtonSize, IconButton } from "./button";
import { cn } from "./cn";
import { type Confirmation, ConfirmDialog } from "./confirm-dialog";
import { listSurface, optionClass, optionGroupLabel } from "./styles";

export interface MenuAction {
	label: string;
	icon?: ReactNode;
	shortcut?: string;
	disabled?: boolean;
	danger?: boolean;
	onSelect?: () => unknown;
	/** The link this item follows, such as a router link. */
	render?: ReactElement;
	/** Draws a tick when true and reserves its space when false. */
	checked?: boolean;
	/** Keeps the menu open after a checked item is selected. */
	keepOpen?: boolean;
	/** Asks before `onSelect` runs. */
	confirm?: Confirmation;
	items?: MenuItems;
}

export interface MenuSection {
	group: string;
	items: readonly MenuAction[];
}

/** An empty entry is skipped, so an item can be left out with a condition. */
export type MenuItems = readonly (MenuAction | MenuSection | "separator" | false | null | undefined)[];

const rowClass = cn(optionClass, "w-full pr-2.5 text-left data-popup-open:bg-accent");
const dangerClass = "text-destructive data-highlighted:bg-destructive-muted";

type Ask = (action: MenuAction) => void;

function Row({ action, submenu = false }: { action: MenuAction; submenu?: boolean }) {
	return (
		<>
			{action.icon ? (
				<span className={cn("flex", !action.danger && "text-muted-foreground")}>{action.icon}</span>
			) : null}
			<span className="min-w-0 flex-1 truncate">{action.label}</span>
			{action.shortcut ? (
				<span className="pl-4 text-xs tracking-wide text-muted-foreground">{action.shortcut}</span>
			) : null}
			{action.checked ? <Check aria-hidden="true" className="ml-2 text-selected-strong" /> : null}
			{submenu ? <ChevronRight aria-hidden="true" className="ml-2 text-muted-foreground" /> : null}
		</>
	);
}

function Action({ action, ask }: { action: MenuAction; ask: Ask }) {
	const className = cn(rowClass, action.danger && dangerClass);

	if (action.items) {
		return (
			<MenuPrimitive.SubmenuRoot disabled={action.disabled}>
				<MenuPrimitive.SubmenuTrigger className={className}>
					<Row action={action} submenu />
				</MenuPrimitive.SubmenuTrigger>
				<Surface items={action.items} ask={ask} sideOffset={2} alignOffset={-4} />
			</MenuPrimitive.SubmenuRoot>
		);
	}

	if (action.render) {
		return (
			<MenuPrimitive.LinkItem closeOnClick className={className} render={action.render}>
				<Row action={action} />
			</MenuPrimitive.LinkItem>
		);
	}

	const select = () => (action.confirm ? ask(action) : action.onSelect?.());

	return action.checked === undefined ? (
		<MenuPrimitive.Item disabled={action.disabled} className={className} onClick={select}>
			<Row action={action} />
		</MenuPrimitive.Item>
	) : (
		<MenuPrimitive.CheckboxItem
			closeOnClick={!action.keepOpen}
			checked={action.checked}
			disabled={action.disabled}
			className={className}
			onCheckedChange={select}
		>
			<Row action={action} />
		</MenuPrimitive.CheckboxItem>
	);
}

function Entries({ items, ask }: { items: MenuItems; ask: Ask }) {
	return items.map((item, index) => {
		if (!item) {
			return null;
		}

		if (item === "separator") {
			return <MenuPrimitive.Separator key={`separator-${index}`} className="-mx-1 my-1 h-px bg-border" />;
		}

		if ("group" in item) {
			return (
				<MenuPrimitive.Group key={item.group}>
					<MenuPrimitive.GroupLabel className={optionGroupLabel}>{item.group}</MenuPrimitive.GroupLabel>
					{item.items.map((action) => (
						<Action key={action.label} action={action} ask={ask} />
					))}
				</MenuPrimitive.Group>
			);
		}

		return <Action key={item.label} action={item} ask={ask} />;
	});
}

type Placement = Pick<MenuPrimitive.Positioner.Props, "side" | "align" | "sideOffset" | "alignOffset">;

function Surface({ items, ask, ...placement }: Placement & { items: MenuItems; ask: Ask }) {
	return (
		<MenuPrimitive.Portal>
			<MenuPrimitive.Positioner collisionPadding={8} className="z-50 outline-none" {...placement}>
				<MenuPrimitive.Popup className={cn(listSurface, "min-w-48")}>
					<Entries items={items} ask={ask} />
				</MenuPrimitive.Popup>
			</MenuPrimitive.Positioner>
		</MenuPrimitive.Portal>
	);
}

function useConfirmation() {
	const [asked, setAsked] = useState<MenuAction | null>(null);
	const [open, setOpen] = useState(false);

	const ask: Ask = (action) => {
		setAsked(action);
		setOpen(true);
	};

	const dialog = asked?.confirm ? (
		<ConfirmDialog
			danger={asked.danger}
			confirmLabel={asked.label}
			{...asked.confirm}
			open={open}
			onOpenChange={setOpen}
			onConfirm={() => asked.onSelect?.()}
		/>
	) : null;

	return { ask, dialog };
}

export function Menu({
	trigger,
	items,
	side = "bottom",
	align = "start",
}: Pick<Placement, "side" | "align"> & { trigger: ReactElement; items: MenuItems }) {
	const { ask, dialog } = useConfirmation();

	return (
		<Fragment>
			<MenuPrimitive.Root>
				<MenuPrimitive.Trigger render={trigger} />
				<Surface items={items} ask={ask} side={side} align={align} sideOffset={6} />
			</MenuPrimitive.Root>
			{dialog}
		</Fragment>
	);
}

/** Renders nothing when there is nothing to offer. */
export function ActionMenu({ label, items, size = "sm" }: { label: string; items: MenuItems; size?: ButtonSize }) {
	return items.some(Boolean) ? (
		<Menu
			align="end"
			items={items}
			trigger={
				<IconButton label={label} size={size}>
					<Ellipsis aria-hidden="true" />
				</IconButton>
			}
		/>
	) : null;
}

export function ContextMenu({ items, children }: { items: MenuItems; children: ReactElement }) {
	const { ask, dialog } = useConfirmation();

	return (
		<Fragment>
			<ContextMenuPrimitive.Root>
				<ContextMenuPrimitive.Trigger render={children} />
				<Surface items={items} ask={ask} />
			</ContextMenuPrimitive.Root>
			{dialog}
		</Fragment>
	);
}
