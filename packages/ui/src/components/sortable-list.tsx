"use client";

import { GripVertical } from "lucide-react";
import { type KeyboardEvent, type PointerEvent, type ReactNode, useEffect, useId, useRef, useState } from "react";
import { cn } from "./cn";
import { focusRing, panelClass } from "./styles";

export interface SortableItem {
	id: string;
	/** Used in the accessible name of the handle and in announcements. */
	name: string;
}

interface Drag {
	index: number;
	target: number;
	offset: number;
	step: number;
}

const edge = 60;

function moved<Item>(items: readonly Item[], from: number, to: number): Item[] {
	const next = [...items];
	next.splice(to, 0, ...next.splice(from, 1));
	return next;
}

/** Items are moved by dragging the handle, or with the arrow keys while the handle is focused. */
export function SortableList<Item extends SortableItem>({
	label,
	items,
	onItemsChange,
	renderItem = ({ name }) => name,
	name,
	disabled = false,
	className,
}: {
	/** The accessible name, such as "Delivery stops". */
	label: string;
	items: readonly Item[];
	onItemsChange: (items: Item[]) => void;
	renderItem?: (item: Item) => ReactNode;
	/** The form receives the ids in order under this name. */
	name?: string;
	disabled?: boolean;
	className?: string;
}) {
	const hintId = useId();
	const list = useRef<HTMLUListElement>(null);
	const origin = useRef<{ y: number; middles: number[] } | null>(null);
	const focusNext = useRef<string | null>(null);
	const [drag, setDrag] = useState<Drag | null>(null);
	const [announcement, setAnnouncement] = useState("");

	useEffect(() => {
		const index = items.findIndex(({ id }) => id === focusNext.current);
		focusNext.current = null;
		list.current?.children[index]?.querySelector("button")?.focus();
	}, [items]);

	useEffect(() => {
		if (!drag) {
			return;
		}

		const cancel = (event: globalThis.KeyboardEvent) => event.key === "Escape" && stop();
		window.addEventListener("keydown", cancel);
		return () => window.removeEventListener("keydown", cancel);
	}, [drag !== null]);

	function stop() {
		origin.current = null;
		setDrag(null);
	}

	function move(from: number, to: number) {
		const item = items[from];

		if (item && to !== from && to >= 0 && to < items.length) {
			setAnnouncement(`${item.name} moved to position ${to + 1} of ${items.length}.`);
			onItemsChange(moved(items, from, to));
		}
	}

	function start(event: PointerEvent<HTMLElement>, index: number) {
		if (disabled || !event.isPrimary || event.button !== 0) {
			return;
		}

		const boxes = Array.from(list.current?.children ?? []).map((row) => row.getBoundingClientRect());
		const [first, second] = boxes;
		event.currentTarget.setPointerCapture?.(event.pointerId);
		origin.current = {
			y: event.clientY + window.scrollY,
			middles: boxes.map(({ top, height }) => top + window.scrollY + height / 2),
		};
		setDrag({ index, target: index, offset: 0, step: (boxes[index]?.height ?? 0) + (first && second ? second.top - first.bottom : 0) });
	}

	function follow(event: PointerEvent) {
		if (!drag || !origin.current || !event.isPrimary) {
			return;
		}

		window.scrollBy(0, event.clientY > window.innerHeight - edge ? 12 : event.clientY < edge ? -12 : 0);
		const { y, middles } = origin.current;
		const offset = event.clientY + window.scrollY - y;
		const middle = (middles[drag.index] ?? 0) + offset;
		const target = middles.filter((other, index) => index !== drag.index && other < middle).length;
		setDrag({ ...drag, offset, target });
	}

	function drop() {
		if (drag) {
			move(drag.index, drag.target);
		}

		stop();
	}

	function press(event: KeyboardEvent, index: number, id: string) {
		const target = { ArrowUp: index - 1, ArrowDown: index + 1, Home: 0, End: items.length - 1 }[event.key];

		if (target !== undefined && !drag) {
			event.preventDefault();
			focusNext.current = id;
			move(index, target);
		}
	}

	function shiftOf(index: number): number {
		if (!drag) {
			return 0;
		}

		if (index === drag.index) {
			return drag.offset;
		}

		const down = index > drag.index && index <= drag.target;
		const up = index < drag.index && index >= drag.target;
		return down ? -drag.step : up ? drag.step : 0;
	}

	return (
		<div className={cn("relative min-w-0", className)}>
			<p id={hintId} className="sr-only">
				Drag, or press the up and down arrow keys, to move the item.
			</p>
			<ul ref={list} aria-label={label} className="grid gap-2">
				{items.map((item, index) => (
					<li
						key={item.id}
						style={drag ? { transform: `translateY(${shiftOf(index)}px)` } : undefined}
						className={cn(
							panelClass,
							"flex min-w-0 items-center gap-1 rounded-lg py-1 pr-3 pl-1 text-sm",
							drag && (drag.index === index ? "relative z-1 shadow-floating" : "transition-transform duration-150"),
							disabled && "opacity-55",
						)}
					>
						<button
							type="button"
							disabled={disabled}
							aria-label={`Move ${item.name}`}
							aria-describedby={hintId}
							onPointerDown={(event) => start(event, index)}
							onPointerMove={follow}
							onPointerUp={drop}
							onPointerCancel={stop}
							onKeyDown={(event) => press(event, index, item.id)}
							className={cn(
								"flex h-9 w-7 shrink-0 touch-none items-center justify-center rounded-md text-muted-foreground hover:text-foreground disabled:pointer-events-none pointer-coarse:h-11 pointer-coarse:w-11",
								drag ? "cursor-grabbing!" : "cursor-grab!",
								focusRing,
							)}
						>
							<GripVertical aria-hidden="true" className="size-4" />
						</button>
						<div className="min-w-0 flex-1">{renderItem(item)}</div>
						{name ? <input type="hidden" name={name} value={item.id} disabled={disabled} /> : null}
					</li>
				))}
			</ul>
			<p role="status" className="sr-only">
				{announcement}
			</p>
		</div>
	);
}
