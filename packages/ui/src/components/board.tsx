"use client";

import { ArrowDown, ArrowUp, CornerDownRight } from "lucide-react";
import { Fragment, type PointerEvent, type ReactNode, useEffect, useRef, useState } from "react";
import { cn } from "./cn";
import { ActionMenu, type MenuItems } from "./menu";
import { panelClass, type Tone, toneFill, trayClass } from "./styles";

export interface BoardColumn {
	id: string;
	label: string;
	tone?: Tone;
}

export interface BoardItem {
	id: string;
	/** The id of the column that contains the item. */
	column: string;
	/** Used in the menu label and in screen reader announcements. */
	name: string;
}

export interface BoardMove {
	id: string;
	column: string;
	/** Zero-based position in the new column. */
	index: number;
}

/** Returns the items in their new order, with the moved item in its new column. */
export function moveItem<Item extends BoardItem>(items: readonly Item[], { id, column, index }: BoardMove): Item[] {
	const moved = items.find((item) => item.id === id);
	const rest = items.filter((item) => item.id !== id);

	if (!moved) {
		return rest;
	}

	const next = rest.filter((item) => item.column === column)[Math.max(0, index)];
	const at = next ? rest.indexOf(next) : rest.length;
	return [...rest.slice(0, at), { ...moved, column }, ...rest.slice(at)];
}

const dragDistance = 5;
const edge = 48;
const controls = "button, input, select, textarea";

interface Drag {
	id: string;
	x: number;
	y: number;
	width: number;
	target: { column: string; index: number };
}

/** Items can be dragged with a mouse. Keyboard and touch users move them from the menu on each card. */
export function Board<Item extends BoardItem>({
	label,
	columns,
	items,
	onItemsChange,
	renderItem,
	itemActions,
	empty = "No items",
	className,
}: {
	/** The accessible name, such as "Cars by stage". */
	label: string;
	columns: readonly BoardColumn[];
	/** Displayed in the order given. */
	items: readonly Item[];
	/** Receives the reordered items and the move. The board is read-only when this is omitted. */
	onItemsChange?: (items: Item[], move: BoardMove) => void;
	renderItem: (item: Item) => ReactNode;
	/** Additional entries for the menu on each card. */
	itemActions?: (item: Item) => MenuItems;
	empty?: ReactNode;
	className?: string;
}) {
	const board = useRef<HTMLDivElement>(null);
	const press = useRef<{ id: string; x: number; y: number; left: number; top: number; width: number } | null>(null);
	const dragged = useRef(false);
	const focusNext = useRef<string | null>(null);
	const [drag, setDrag] = useState<Drag | null>(null);
	const [announcement, setAnnouncement] = useState("");
	const held = drag ? items.find((item) => item.id === drag.id) : undefined;

	useEffect(() => {
		const card = cardsIn(board.current).find((element) => element.dataset.card === focusNext.current);
		focusNext.current = null;
		card?.querySelector<HTMLElement>('[aria-haspopup="menu"]')?.focus();
	}, [items]);

	useEffect(() => {
		if (!drag) {
			return;
		}

		const cancel = (event: KeyboardEvent) => event.key === "Escape" && stop();
		window.addEventListener("keydown", cancel);
		return () => window.removeEventListener("keydown", cancel);
	}, [drag !== null]);

	function stop() {
		press.current = null;
		setDrag(null);
	}

	function release() {
		stop();
		setTimeout(() => {
			dragged.current = false;
		});
	}

	function move(item: Item, column: string, index: number) {
		const next = moveItem(items, { id: item.id, column, index });
		const stage = next.filter((other) => other.column === column);
		const place = stage.findIndex((other) => other.id === item.id);
		const title = columns.find(({ id }) => id === column)?.label ?? column;

		if (next.every((other, at) => other.id === items[at]?.id && other.column === items[at]?.column)) {
			return;
		}

		setAnnouncement(`${item.name} moved to ${title}, ${place + 1} of ${stage.length}.`);
		onItemsChange?.(next, { id: item.id, column, index: place });
	}

	function pressCard(event: PointerEvent<HTMLElement>, id: string) {
		const pressed = event.target as Element;
		const onCard = event.currentTarget.contains(pressed) && !pressed.closest(controls);
		dragged.current = false;

		if (!onItemsChange || !onCard || event.pointerType === "touch" || event.button !== 0) {
			return;
		}

		const box = event.currentTarget.getBoundingClientRect();
		press.current = {
			id,
			x: event.clientX,
			y: event.clientY,
			left: event.clientX - box.left,
			top: event.clientY - box.top,
			width: box.width,
		};
	}

	function dragCard(event: PointerEvent<HTMLElement>) {
		const from = press.current;

		if (!from || !board.current || (!drag && Math.hypot(event.clientX - from.x, event.clientY - from.y) < dragDistance)) {
			return;
		}

		if (!drag) {
			dragged.current = true;
			event.currentTarget.setPointerCapture?.(event.pointerId);
		}

		const frame = board.current.getBoundingClientRect();
		board.current.scrollLeft += event.clientX > frame.right - edge ? 12 : event.clientX < frame.left + edge ? -12 : 0;
		setDrag({
			id: from.id,
			x: event.clientX - from.left,
			y: event.clientY - from.top,
			width: from.width,
			target: targetAt(board.current, event.clientX, event.clientY, from.id),
		});
	}

	function dropCard() {
		if (drag && held) {
			move(held, drag.target.column, drag.target.index);
		}

		release();
	}

	function actionsFor(item: Item): MenuItems {
		const stage = items.filter((other) => other.column === item.column);
		const place = stage.indexOf(item);
		const more = itemActions?.(item) ?? [];
		const go = (column: string, index: number) => () => {
			focusNext.current = item.id;
			move(item, column, index);
		};

		return onItemsChange
			? [
					{
						group: "Move to",
						items: columns
							.filter(({ id }) => id !== item.column)
							.map(({ id, label: title }) => ({
								label: title,
								icon: <CornerDownRight aria-hidden="true" />,
								onSelect: go(id, 0),
							})),
					},
					"separator",
					{ label: "Move up", icon: <ArrowUp aria-hidden="true" />, disabled: place === 0, onSelect: go(item.column, place - 1) },
					{
						label: "Move down",
						icon: <ArrowDown aria-hidden="true" />,
						disabled: place === stage.length - 1,
						onSelect: go(item.column, place + 1),
					},
					more.length > 0 && "separator",
					...more,
				]
			: more;
	}

	return (
		<section aria-label={label} className={cn("w-full min-w-0", className)}>
			<div ref={board} className="flex snap-x scroll-px-px gap-3 overflow-x-auto p-px pb-2 md:snap-none">
				{columns.map((column) => {
					const stage = items.filter((item) => item.column === column.id);
					const others = stage.filter((item) => item.id !== drag?.id);
					const lineBefore = drag?.target.column === column.id ? (others[drag.target.index]?.id ?? "end") : null;

					return (
						<div
							key={column.id}
							data-column={column.id}
							className={cn(trayClass, "flex w-72 max-w-[85vw] shrink-0 grow snap-start flex-col rounded-xl")}
						>
							<h3 className="flex items-center gap-2 px-3.5 pt-3 pb-2 text-ui font-medium">
								<span aria-hidden="true" className={cn("size-2 rounded-full", toneFill[column.tone ?? "neutral"])} />
								{column.label}
								<span className="ml-auto text-muted-foreground tabular-nums">{stage.length}</span>
							</h3>
							<ul className="flex min-h-24 flex-1 flex-col p-2 pt-0">
								{stage.map((item) => {
									const actions = actionsFor(item);

									return (
										<Fragment key={item.id}>
											{lineBefore === item.id ? <DropLine /> : null}
											<li
												data-card={item.id}
												onPointerDown={(event) => pressCard(event, item.id)}
												onPointerMove={dragCard}
												onPointerUp={dropCard}
												onPointerCancel={release}
												onDragStart={(event) => event.preventDefault()}
												onClickCapture={(event) => {
													if (dragged.current) {
														event.preventDefault();
														event.stopPropagation();
													}
												}}
												className={cn(
													panelClass,
													"relative mb-2 rounded-lg p-3 text-ui last:mb-0",
													onItemsChange && "pointer-fine:cursor-grab pointer-fine:select-none",
													drag?.id === item.id && "opacity-40",
												)}
											>
												{renderItem(item)}
												{actions.length > 0 ? (
													<div className="absolute top-1.5 right-1.5">
														<ActionMenu label={`Actions for ${item.name}`} items={actions} />
													</div>
												) : null}
											</li>
										</Fragment>
									);
								})}
								{lineBefore === "end" ? <DropLine /> : null}
								{stage.length === 0 && !drag ? (
									<li className="m-auto text-ui text-muted-foreground">{empty}</li>
								) : null}
							</ul>
						</div>
					);
				})}
			</div>
			{drag && held ? (
				<div
					aria-hidden="true"
					inert
					className="pointer-events-none fixed z-50 rotate-1 rounded-lg bg-card p-3 text-ui shadow-floating"
					style={{ left: drag.x, top: drag.y, width: drag.width }}
				>
					{renderItem(held)}
				</div>
			) : null}
			<p role="status" className="sr-only">
				{announcement}
			</p>
		</section>
	);
}

function DropLine() {
	return <li aria-hidden="true" className="mb-2 h-0.5 shrink-0 rounded-full bg-selected" />;
}

function cardsIn(element: Element | null): HTMLElement[] {
	return Array.from(element?.querySelectorAll<HTMLElement>("[data-card]") ?? []);
}

function targetAt(board: HTMLElement, x: number, y: number, id: string): Drag["target"] {
	const distance = (element: Element) => {
		const { left, right } = element.getBoundingClientRect();
		return Math.max(left - x, x - right, 0);
	};
	const [nearest] = Array.from(board.querySelectorAll<HTMLElement>("[data-column]")).sort((a, b) => distance(a) - distance(b));
	const above = cardsIn(nearest ?? null).filter((card) => {
		const { top, height } = card.getBoundingClientRect();
		return card.dataset.card !== id && top + height / 2 < y;
	});

	return { column: nearest?.dataset.column ?? "", index: above.length };
}
