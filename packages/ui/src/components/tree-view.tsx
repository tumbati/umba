"use client";

import { ChevronRight } from "lucide-react";
import { type KeyboardEvent, type ReactNode, useRef, useState } from "react";
import { cn } from "./cn";

export interface TreeItem {
	id: string;
	label: string;
	icon?: ReactNode;
	/** Displayed at the end of the row, such as a count. */
	detail?: ReactNode;
	items?: readonly TreeItem[];
}

interface TreeRow {
	item: TreeItem;
	level: number;
	position: number;
	siblings: number;
	parent: string | null;
}

function rowsOf(items: readonly TreeItem[], expanded: ReadonlySet<string>, level = 1, parent: string | null = null): TreeRow[] {
	return items.flatMap((item, index) => [
		{ item, level, position: index + 1, siblings: items.length, parent },
		...(item.items && expanded.has(item.id) ? rowsOf(item.items, expanded, level + 1, item.id) : []),
	]);
}

export function TreeView({
	label,
	items,
	selected,
	onSelect,
	expanded,
	defaultExpanded = [],
	onExpandedChange,
	className,
}: {
	/** The accessible name, such as "Accounts". */
	label: string;
	items: readonly TreeItem[];
	/** The id of the selected item. */
	selected?: string | null;
	/** Selecting a row expands or collapses it when this is omitted. */
	onSelect?: (item: TreeItem) => void;
	/** The ids of the expanded items. */
	expanded?: readonly string[];
	defaultExpanded?: readonly string[];
	onExpandedChange?: (ids: string[]) => void;
	className?: string;
}) {
	const tree = useRef<HTMLUListElement>(null);
	const [local, setLocal] = useState(defaultExpanded);
	const [focused, setFocused] = useState<string | null>(null);
	const open = new Set(expanded ?? local);
	const rows = rowsOf(items, open);
	const active = [focused, selected].find((id) => rows.some(({ item }) => item.id === id)) ?? rows[0]?.item.id;

	function toggle(id: string, on = !open.has(id)) {
		const next = new Set(open);

		if (on) {
			next.add(id);
		} else {
			next.delete(id);
		}

		setLocal([...next]);
		onExpandedChange?.([...next]);
	}

	function choose(item: TreeItem) {
		setFocused(item.id);

		if (onSelect) {
			onSelect(item);
		} else if (item.items) {
			toggle(item.id);
		}
	}

	function focus(id: string | null | undefined) {
		const index = rows.findIndex(({ item }) => item.id === id);

		if (index !== -1) {
			tree.current?.querySelectorAll<HTMLElement>('[role="treeitem"]')[index]?.focus();
		}
	}

	function press(event: KeyboardEvent, { item, parent }: TreeRow, index: number) {
		const branch = item.items !== undefined;
		const isOpen = open.has(item.id);
		const at = (place: number) => rows[place]?.item.id;
		const keys: Record<string, () => void> = {
			ArrowDown: () => focus(at(index + 1)),
			ArrowUp: () => focus(at(index - 1)),
			Home: () => focus(at(0)),
			End: () => focus(at(rows.length - 1)),
			ArrowRight: () => branch && (isOpen ? focus(item.items?.[0]?.id) : toggle(item.id, true)),
			ArrowLeft: () => (branch && isOpen ? toggle(item.id, false) : focus(parent)),
			Enter: () => choose(item),
			" ": () => choose(item),
		};
		const act = keys[event.key];

		if (event.ctrlKey || event.metaKey || event.altKey) {
			return;
		}

		if (act) {
			event.preventDefault();
			act();
		} else if (event.key.length === 1) {
			const letter = event.key.toLowerCase();
			const after = [...rows.slice(index + 1), ...rows.slice(0, index + 1)];
			focus(after.find((row) => row.item.label.toLowerCase().startsWith(letter))?.item.id);
		}
	}

	return (
		<ul ref={tree} role="tree" aria-label={label} className={cn("grid min-w-0 gap-px text-ui", className)}>
			{rows.map((row, index) => {
				const { item, level, position, siblings } = row;
				const branch = item.items !== undefined;

				return (
					<li
						key={item.id}
						role="treeitem"
						aria-level={level}
						aria-posinset={position}
						aria-setsize={siblings}
						aria-label={item.label}
						aria-expanded={branch ? open.has(item.id) : undefined}
						aria-selected={onSelect ? item.id === selected : undefined}
						tabIndex={item.id === active ? 0 : -1}
						onFocus={() => setFocused(item.id)}
						onKeyDown={(event) => press(event, row, index)}
						onClick={() => choose(item)}
						style={{ paddingInlineStart: `${(level - 1) * 1.25 + 0.25}rem` }}
						className={cn(
							"flex h-8 cursor-default items-center gap-1.5 rounded-lg pr-2.5 transition-colors outline-none select-none hover:bg-accent pointer-coarse:h-11",
							"focus-visible:ring-3 focus-visible:ring-ring/30 aria-selected:bg-selected-muted aria-selected:font-medium",
						)}
					>
						<span
							aria-hidden="true"
							onClick={(event) => {
								if (branch) {
									event.stopPropagation();
									setFocused(item.id);
									toggle(item.id);
								}
							}}
							className="flex size-6 shrink-0 items-center justify-center rounded-md text-muted-foreground pointer-coarse:size-9"
						>
							{branch ? (
								<ChevronRight className={cn("size-3.5 transition-transform duration-150", open.has(item.id) && "rotate-90")} />
							) : null}
						</span>
						{item.icon ? (
							<span aria-hidden="true" className="flex shrink-0 text-muted-foreground [&_svg:not([class*='size-'])]:size-4">
								{item.icon}
							</span>
						) : null}
						<span className="min-w-0 flex-1 truncate">{item.label}</span>
						{item.detail !== undefined ? <span className="shrink-0 text-muted-foreground tabular-nums">{item.detail}</span> : null}
					</li>
				);
			})}
		</ul>
	);
}
