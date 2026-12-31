"use client";

import { Plus, X } from "lucide-react";
import { useEffect, useId, useRef, useState } from "react";
import { Button, IconButton } from "./button";
import { cn } from "./cn";
import { Input } from "./input";
import { NumberInput } from "./number-input";
import { trayClass, trayPanelClass } from "./styles";

export interface LineItem {
	id: string;
	description: string;
	quantity: number | null;
	price: number | null;
}

export interface LineTotals {
	subtotal: number;
	tax: number;
	total: number;
}

interface TotalOptions {
	/** A fraction, such as 0.165 for 16.5%. */
	taxRate?: number;
	/** The decimal places used by the currency. */
	decimals?: number;
}

function round(value: number, decimals: number): number {
	const scale = 10 ** decimals;
	return Math.round((value + Math.sign(value) * Number.EPSILON * Math.abs(value)) * scale) / scale;
}

export function lineAmount({ quantity, price }: LineItem, decimals = 2): number {
	return round((quantity ?? 0) * (price ?? 0), decimals);
}

export function lineTotals(items: readonly LineItem[], { taxRate = 0, decimals = 2 }: TotalOptions = {}): LineTotals {
	const subtotal = round(
		items.reduce((sum, item) => sum + lineAmount(item, decimals), 0),
		decimals,
	);
	const tax = round(subtotal * taxRate, decimals);
	return { subtotal, tax, total: round(subtotal + tax, decimals) };
}

const rowGrid = "sm:grid sm:grid-cols-[minmax(0,1fr)_6rem_9rem_8rem_2.25rem] sm:items-center sm:gap-3";

/** The form receives the items as JSON under `name`. */
export function LineItems({
	label = "Items",
	name,
	value,
	defaultValue = [],
	onValueChange,
	currency,
	taxRate = 0,
	taxLabel = "Tax",
	decimals = 2,
	addLabel = "Add item",
	disabled = false,
	className,
}: TotalOptions & {
	label?: string;
	name?: string;
	value?: readonly LineItem[];
	defaultValue?: readonly LineItem[];
	onValueChange?: (items: LineItem[], totals: LineTotals) => void;
	/** An ISO 4217 code, such as MWK. */
	currency: string;
	taxLabel?: string;
	addLabel?: string;
	disabled?: boolean;
	className?: string;
}) {
	const prefix = useId();
	const list = useRef<HTMLUListElement>(null);
	const addButton = useRef<HTMLButtonElement>(null);
	const created = useRef(0);
	const focusNext = useRef<number | "add" | null>(null);
	const [local, setLocal] = useState(defaultValue);
	const items = value ?? local;
	const totals = lineTotals(items, { taxRate, decimals });
	const money = new Intl.NumberFormat(undefined, {
		style: "currency",
		currency,
		currencyDisplay: "code",
		minimumFractionDigits: decimals,
		maximumFractionDigits: decimals,
	});

	useEffect(() => {
		const target = focusNext.current;
		focusNext.current = null;

		if (target === "add") {
			addButton.current?.focus();
		} else if (target !== null) {
			list.current?.children[target]?.querySelector("input")?.focus();
		}
	}, [items]);

	function change(next: LineItem[]) {
		setLocal(next);
		onValueChange?.(next, lineTotals(next, { taxRate, decimals }));
	}

	function update(id: string, part: Partial<LineItem>) {
		change(items.map((item) => (item.id === id ? { ...item, ...part } : item)));
	}

	function add() {
		created.current += 1;
		focusNext.current = items.length;
		change([...items, { id: `${prefix}-${created.current}`, description: "", quantity: 1, price: null }]);
	}

	function remove(index: number) {
		focusNext.current = items.length === 1 ? "add" : Math.max(0, index - 1);
		change(items.filter((_, at) => at !== index));
	}

	const summary = [
		...(taxRate > 0
			? [
					{ label: "Subtotal", amount: totals.subtotal },
					{ label: `${taxLabel} (${(taxRate * 100).toLocaleString(undefined, { maximumFractionDigits: 2 })}%)`, amount: totals.tax },
				]
			: []),
		{ label: "Total", amount: totals.total },
	];

	return (
		<section aria-label={label} className={cn(trayClass, "min-w-0 rounded-xl", className)}>
			{name ? <input type="hidden" name={name} value={JSON.stringify(items)} disabled={disabled} /> : null}
			<div aria-hidden="true" className={cn(rowGrid, "hidden px-4 py-2.5 text-ui font-medium text-muted-foreground")}>
				<span>Description</span>
				<span>Quantity</span>
				<span>Price</span>
				<span className="text-right">Amount</span>
			</div>
			<div className={cn(trayPanelClass, "max-sm:rounded-t-xl")}>
				<ul ref={list} className="divide-y">
					{items.map((item, index) => {
						const place = `item ${index + 1}`;

						return (
							<li key={item.id} className={cn(rowGrid, "grid grid-cols-2 gap-3 p-4 sm:py-2.5")}>
								<div className="col-span-2 flex items-center gap-2 sm:col-span-1">
									<Input
										aria-label={`Description, ${place}`}
										placeholder="Description"
										value={item.description}
										disabled={disabled}
										onValueChange={(description) => update(item.id, { description })}
									/>
									<RemoveButton place={place} disabled={disabled} onRemove={() => remove(index)} className="sm:hidden" />
								</div>
								<div className="grid gap-1.5">
									<PhoneLabel>Quantity</PhoneLabel>
									<NumberInput
										aria-label={`Quantity, ${place}`}
										placeholder="Quantity"
										min={0}
										value={item.quantity}
										disabled={disabled}
										onValueChange={(quantity) => update(item.id, { quantity })}
									/>
								</div>
								<div className="grid gap-1.5">
									<PhoneLabel>Price</PhoneLabel>
									<NumberInput
										aria-label={`Price, ${place}`}
										placeholder="Price"
										min={0}
										decimals={decimals}
										value={item.price}
										disabled={disabled}
										onValueChange={(price) => update(item.id, { price })}
									/>
								</div>
								<p className="col-span-2 flex justify-between text-sm tabular-nums sm:col-span-1 sm:block sm:text-right">
									<span className="text-muted-foreground sm:sr-only">Amount</span> {money.format(lineAmount(item, decimals))}
								</p>
								<RemoveButton place={place} disabled={disabled} onRemove={() => remove(index)} className="max-sm:hidden" />
							</li>
						);
					})}
				</ul>
				{items.length === 0 ? <p className="px-4 py-8 text-center text-ui text-muted-foreground">No items added</p> : null}
				<div className="border-t p-3">
					<Button ref={addButton} size="sm" variant="ghost" disabled={disabled} onClick={add}>
						<Plus aria-hidden="true" />
						{addLabel}
					</Button>
				</div>
			</div>
			<dl className="ml-auto grid gap-1.5 px-4 py-3 text-ui sm:max-w-72">
				{summary.map(({ label: line, amount }, index) => (
					<div
						key={line}
						className={cn(
							"flex justify-between gap-6 tabular-nums",
							index === summary.length - 1 ? "text-sm font-semibold" : "text-muted-foreground",
						)}
					>
						<dt>{line}</dt>
						<dd>{money.format(amount)}</dd>
					</div>
				))}
			</dl>
		</section>
	);
}

function PhoneLabel({ children }: { children: string }) {
	return (
		<span aria-hidden="true" className="text-ui text-muted-foreground sm:hidden">
			{children}
		</span>
	);
}

function RemoveButton({
	place,
	disabled,
	onRemove,
	className,
}: {
	place: string;
	disabled: boolean;
	onRemove: () => void;
	className?: string;
}) {
	return (
		<IconButton label={`Remove ${place}`} disabled={disabled} onClick={onRemove} className={className}>
			<X aria-hidden="true" />
		</IconButton>
	);
}
