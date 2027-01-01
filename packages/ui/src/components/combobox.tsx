"use client";

import { Combobox as ComboboxPrimitive } from "@base-ui/react/combobox";
import { Check, ChevronsUpDown, Plus, X } from "lucide-react";
import { type ReactNode, useId, useState } from "react";
import { cn } from "./cn";
import type { Option } from "./option";
import { OptionBody } from "./select";
import { Spinner } from "./spinner";
import { fieldFrame, fieldHeight, listSurface, optionClass } from "./styles";
import { type OptionSearch, useOptionSearch } from "./use-option-search";

interface SharedProps {
	options?: readonly Option[];
	/** Fetches matches as the user types. Used instead of `options`. */
	search?: OptionSearch;
	/** Offers to add the typed text when no option matches it exactly. */
	onCreate?: (label: string) => Option | Promise<Option>;
	name?: string;
	placeholder?: string;
	emptyText?: string;
	disabled?: boolean;
	required?: boolean;
	className?: string;
	"aria-label"?: string;
}

const createValue = "\u0000create";

const sameValue = (a: Option, b: Option) => a.value === b.value;
const matches = (option: Option, query: string) => option.label.toLowerCase().includes(query.trim().toLowerCase());

function useItems({ options, search, onCreate }: SharedProps, query: string, open: boolean, settled: string) {
	const filter = query === settled ? "" : query.trim();
	const found = useOptionSearch(search, filter, open);
	const [creating, setCreating] = useState(false);
	const [failed, setFailed] = useState(false);
	const listed = search ? found.options : (options ?? []).filter((option) => matches(option, filter));
	const exact = listed.some((option) => option.label.toLowerCase() === filter.toLowerCase());
	const loading = search !== undefined && found.status === "loading";
	const creatable = onCreate !== undefined && filter !== "" && !exact && !loading;

	async function resolve(option: Option): Promise<Option | null> {
		if (option.value !== createValue || !onCreate) {
			return option;
		}

		setCreating(true);
		setFailed(false);

		try {
			return await onCreate(filter);
		} catch {
			setFailed(true);
			return null;
		} finally {
			setCreating(false);
		}
	}

	return {
		items: creatable ? [...listed, { value: createValue, label: filter }] : [...listed],
		busy: loading || creating,
		problem: failed
			? "Unable to add the option. Try again."
			: found.status === "failed"
				? "Unable to load the options. Try again."
				: null,
		resolve,
	};
}

/** The form receives the option's value under `name`. */
export function Combobox({
	value,
	defaultValue = null,
	onValueChange,
	name,
	placeholder = "Search",
	emptyText,
	disabled,
	required,
	className,
	"aria-label": ariaLabel,
	...source
}: SharedProps & {
	value?: Option | null;
	defaultValue?: Option | null;
	onValueChange?: (value: Option | null) => void;
}) {
	const triggerId = useId();
	const [own, setOwn] = useState(defaultValue);
	const chosen = value === undefined ? own : value;
	const [query, setQuery] = useState(chosen?.label ?? "");
	const [open, setOpen] = useState(false);
	const { items, busy, problem, resolve } = useItems(source, query, open, chosen?.label ?? "");

	async function choose(next: Option | null) {
		const option = next && (await resolve(next));

		if (next && !option) {
			return;
		}

		setOwn(option);
		setQuery(option?.label ?? "");
		onValueChange?.(option);
	}

	return (
		<ComboboxPrimitive.Root<Option>
			name={name}
			items={items}
			filter={null}
			value={chosen}
			inputValue={open ? query : (chosen?.label ?? "")}
			open={open}
			disabled={disabled}
			required={required}
			isItemEqualToValue={sameValue}
			onOpenChange={(next) => {
				setOpen(next);
				setQuery(chosen?.label ?? "");
			}}
			onInputValueChange={setQuery}
			onValueChange={(next) => void choose(next)}
		>
			<ComboboxPrimitive.InputGroup
				className={cn(fieldFrame, fieldHeight, "flex items-center gap-1 pr-1.5 pl-3", className)}
			>
				<ComboboxPrimitive.Input
					aria-label={ariaLabel}
					placeholder={placeholder}
					className="h-full min-w-0 flex-1 bg-transparent outline-none placeholder:text-muted-foreground"
				/>
				{chosen && !required ? (
					<ComboboxPrimitive.Clear aria-label="Clear selection" className={affixClass}>
						<X aria-hidden="true" className="size-3.5" />
					</ComboboxPrimitive.Clear>
				) : null}
				<ComboboxPrimitive.Trigger id={triggerId} aria-label="Show options" aria-labelledby={undefined} className={affixClass}>
					{busy ? <Spinner className="size-3.5" /> : <ChevronsUpDown aria-hidden="true" className="size-3.5" />}
				</ComboboxPrimitive.Trigger>
			</ComboboxPrimitive.InputGroup>
			<ComboboxPopup busy={busy} problem={problem} emptyText={emptyText} />
		</ComboboxPrimitive.Root>
	);
}

/** The form receives one value under `name` for each option chosen. */
export function MultiCombobox({
	value,
	defaultValue = [],
	onValueChange,
	name,
	placeholder = "Search",
	emptyText,
	disabled,
	required,
	className,
	"aria-label": ariaLabel,
	...source
}: SharedProps & {
	value?: Option[];
	defaultValue?: Option[];
	onValueChange?: (value: Option[]) => void;
}) {
	const [own, setOwn] = useState(defaultValue);
	const chosen = value ?? own;
	const [query, setQuery] = useState("");
	const [open, setOpen] = useState(false);
	const { items, busy, problem, resolve } = useItems(source, query, open, "");

	async function choose(next: Option[]) {
		const resolved = (await Promise.all(next.map(resolve))).filter((option) => option !== null);
		setOwn(resolved);
		setQuery("");
		onValueChange?.(resolved);
	}

	return (
		<ComboboxPrimitive.Root<Option, true>
			multiple
			name={name}
			items={items}
			filter={null}
			value={chosen}
			inputValue={query}
			open={open}
			disabled={disabled}
			required={required}
			isItemEqualToValue={sameValue}
			onOpenChange={setOpen}
			onInputValueChange={setQuery}
			onValueChange={(next) => void choose(next)}
		>
			<ComboboxPrimitive.InputGroup
				className={cn(fieldFrame, "flex min-h-9 items-center gap-1 py-1 pr-1.5 pl-1.5 pointer-coarse:min-h-11", className)}
			>
				<ComboboxPrimitive.Chips className="flex min-w-0 flex-1 flex-wrap items-center gap-1">
					{chosen.map((option) => (
						<ComboboxPrimitive.Chip
							key={option.value}
							aria-label={option.label}
							className="flex h-6.5 max-w-full items-center gap-0.5 rounded-md bg-muted pr-0.5 pl-2 text-ui outline-none data-highlighted:bg-selected-muted data-highlighted:text-selected-strong"
						>
							<span className="truncate">{option.label}</span>
							<ComboboxPrimitive.ChipRemove
								aria-label={`Remove ${option.label}`}
								className="flex size-6 items-center justify-center rounded-sm text-muted-foreground hover:text-foreground"
							>
								<X aria-hidden="true" className="size-3" />
							</ComboboxPrimitive.ChipRemove>
						</ComboboxPrimitive.Chip>
					))}
					<ComboboxPrimitive.Input
						aria-label={ariaLabel}
						placeholder={chosen.length === 0 ? placeholder : undefined}
						className="h-6.5 min-w-20 flex-1 bg-transparent px-1.5 outline-none placeholder:text-muted-foreground"
					/>
				</ComboboxPrimitive.Chips>
				{busy ? <Spinner className="mr-1.5 size-3.5 text-muted-foreground" /> : null}
			</ComboboxPrimitive.InputGroup>
			<ComboboxPopup busy={busy} problem={problem} emptyText={emptyText} />
		</ComboboxPrimitive.Root>
	);
}

const affixClass =
	"flex size-6 shrink-0 items-center justify-center rounded-sm text-muted-foreground transition-colors hover:bg-accent hover:text-foreground";

function ComboboxPopup({
	busy,
	problem,
	emptyText = "No matches found.",
}: {
	busy: boolean;
	problem: ReactNode;
	emptyText?: string;
}) {
	return (
		<ComboboxPrimitive.Portal>
			<ComboboxPrimitive.Positioner sideOffset={6} collisionPadding={8} className="z-50 outline-none">
				<ComboboxPrimitive.Popup aria-busy={busy || undefined} className={cn(listSurface, "w-(--anchor-width)")}>
					<ComboboxPrimitive.Status className="px-2.5 py-1.5 text-ui text-destructive empty:hidden">
						{problem}
					</ComboboxPrimitive.Status>
					<ComboboxPrimitive.Empty className="px-2.5 py-1.5 text-ui text-muted-foreground empty:hidden">
						{problem ? null : busy ? "Loading" : emptyText}
					</ComboboxPrimitive.Empty>
					<ComboboxPrimitive.List aria-label="Options">
						{(option: Option) => (
							<ComboboxPrimitive.Item
								key={option.value}
								value={option}
								disabled={option.disabled}
								className={cn(optionClass, "pr-8")}
							>
								{option.value === createValue ? (
									<OptionBody option={{ ...option, icon: <Plus aria-hidden="true" /> }}>
										Add “{option.label}”
									</OptionBody>
								) : (
									<OptionBody option={option} />
								)}
								<ComboboxPrimitive.ItemIndicator className="absolute right-2.5 text-selected-strong">
									<Check aria-hidden="true" className="size-3.5" />
								</ComboboxPrimitive.ItemIndicator>
							</ComboboxPrimitive.Item>
						)}
					</ComboboxPrimitive.List>
				</ComboboxPrimitive.Popup>
			</ComboboxPrimitive.Positioner>
		</ComboboxPrimitive.Portal>
	);
}
