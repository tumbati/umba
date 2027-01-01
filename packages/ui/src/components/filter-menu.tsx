"use client";

import { ListFilter } from "lucide-react";
import { useState } from "react";
import { Button } from "./button";
import { Field } from "./field";
import type { Options } from "./option";
import { Popover } from "./popover";
import { MultiSelect } from "./select";

export interface Filter {
	name: string;
	label: string;
	options: Options;
}

export type FilterValues = Record<string, string[]>;

export function FilterMenu({
	filters,
	value,
	onValueChange,
	size = "sm",
}: {
	filters: readonly Filter[];
	value: FilterValues;
	onValueChange: (value: FilterValues) => void;
	size?: "sm" | "md";
}) {
	const [open, setOpen] = useState(false);
	const [draft, setDraft] = useState(value);
	const active = filters.filter((filter) => value[filter.name]?.length).length;

	function commit(next: FilterValues) {
		onValueChange(Object.fromEntries(Object.entries(next).filter(([, chosen]) => chosen.length > 0)));
		setOpen(false);
	}

	return (
		<Popover
			open={open}
			onOpenChange={(next) => {
				setDraft(value);
				setOpen(next);
			}}
			label="Filters"
			className="w-72"
			trigger={
				<Button size={size}>
					<ListFilter aria-hidden="true" />
					Filter
					{active > 0 ? (
						<span className="rounded-full bg-selected px-1.5 text-xs text-selected-foreground tabular-nums">
							{active}
							<span className="sr-only"> in use</span>
						</span>
					) : null}
				</Button>
			}
		>
			<form
				className="grid gap-4"
				onSubmit={(event) => {
					event.preventDefault();
					event.stopPropagation();
					commit(draft);
				}}
			>
				{filters.map((filter) => (
					<Field key={filter.name} label={filter.label}>
						<MultiSelect
							options={filter.options}
							placeholder="Any"
							value={draft[filter.name] ?? []}
							onValueChange={(chosen) => setDraft((current) => ({ ...current, [filter.name]: chosen }))}
						/>
					</Field>
				))}
				<div className="flex justify-end gap-2">
					<Button size="sm" variant="ghost" onClick={() => commit({})}>
						Clear all
					</Button>
					<Button size="sm" variant="primary" type="submit">
						Apply
					</Button>
				</div>
			</form>
		</Popover>
	);
}
