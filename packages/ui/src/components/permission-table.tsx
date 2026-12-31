"use client";

import { type ReactNode, useState } from "react";
import { Checkbox } from "./checkbox";
import { cn } from "./cn";
import { SegmentedControl } from "./segmented-control";
import { Select } from "./select";
import { trayClass, trayPanelClass } from "./styles";

export interface PermissionAction {
	id: string;
	label: string;
	/** The ids of the actions that this one depends on. They are turned on and off with it. */
	requires?: readonly string[];
}

export interface PermissionResource {
	id: string;
	label: string;
	description?: ReactNode;
	/** The ids of the available actions. Every action is available when this is omitted. */
	actions?: readonly string[];
}

export interface PermissionRole {
	id: string;
	label: string;
	/** Prevents changes, such as for an owner who always has full access. */
	locked?: boolean;
}

/** Lists permissions such as "cars:edit" under the id of each role. */
export type Permissions = Record<string, readonly string[]>;

const keyOf = (resource: string, action: string) => `${resource}:${action}`;

function related(start: string, linksOf: (id: string) => readonly string[]): string[] {
	const found = new Set([start]);

	for (const id of found) {
		linksOf(id).forEach((next) => found.add(next));
	}

	return [...found];
}

/** The form receives one value for each permission under `name`, such as "editor:cars:edit". */
export function PermissionTable({
	label = "Permissions",
	name,
	roles,
	resources,
	actions,
	value,
	defaultValue = {},
	onValueChange,
	disabled = false,
	className,
}: {
	label?: string;
	name?: string;
	roles: readonly PermissionRole[];
	resources: readonly PermissionResource[];
	actions: readonly PermissionAction[];
	value?: Permissions;
	defaultValue?: Permissions;
	onValueChange?: (value: Permissions) => void;
	disabled?: boolean;
	className?: string;
}) {
	const [local, setLocal] = useState(defaultValue);
	const [chosen, setChosen] = useState(roles[0]?.id ?? "");
	const permissions = value ?? local;
	const role = roles.find(({ id }) => id === chosen) ?? roles[0];
	const granted = new Set(permissions[role?.id ?? ""]);
	const locked = disabled || role?.locked === true;
	const options = roles.map(({ id, label: title }) => ({ value: id, label: title }));

	const available = (resource: PermissionResource) => actions.filter(({ id }) => resource.actions?.includes(id) ?? true);
	const total = resources.reduce((sum, resource) => sum + available(resource).length, 0);
	const count = resources.reduce(
		(sum, resource) => sum + available(resource).filter(({ id }) => granted.has(keyOf(resource.id, id))).length,
		0,
	);

	function change(resource: PermissionResource, changed: readonly string[], on: boolean) {
		if (!role) {
			return;
		}

		const allowed = new Set(available(resource).map(({ id }) => id));
		const next = new Set(granted);
		const linksOf = (id: string) =>
			on
				? (actions.find((action) => action.id === id)?.requires ?? [])
				: actions.filter(({ requires }) => requires?.includes(id)).map((action) => action.id);

		for (const id of changed.flatMap((start) => related(start, linksOf)).filter((action) => allowed.has(action))) {
			if (on) {
				next.add(keyOf(resource.id, id));
			} else {
				next.delete(keyOf(resource.id, id));
			}
		}

		const updated = { ...permissions, [role.id]: [...next] };
		setLocal(updated);
		onValueChange?.(updated);
	}

	return (
		<section aria-label={label} className={cn(trayClass, "min-w-0 rounded-xl", className)}>
			{name && !disabled
				? Object.entries(permissions).flatMap(([id, keys]) =>
						keys.map((key) => <input key={`${id}:${key}`} type="hidden" name={name} value={`${id}:${key}`} />),
					)
				: null}
			<div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 px-4 py-2.5">
				{roles.length > 4 ? (
					<Select size="sm" aria-label="Role" className="w-48" options={options} value={role?.id} onValueChange={setChosen} />
				) : (
					<SegmentedControl size="sm" label="Role" options={options} value={role?.id ?? ""} onValueChange={setChosen} />
				)}
				<p role="status" className="text-ui text-muted-foreground tabular-nums">
					{count} of {total} permissions{role?.locked ? ", cannot be changed" : ""}
				</p>
			</div>
			<div className={cn(trayPanelClass, "relative overflow-x-auto")}>
				<table aria-label={`${label} for ${role?.label ?? "role"}`} className="w-full text-left text-ui">
					<thead className="border-b text-muted-foreground">
						<tr className="*:px-1 *:py-2.5 *:font-medium *:first:pl-4 sm:*:px-4">
							<th scope="col">Area</th>
							<th scope="col" className="w-12 text-center sm:w-20">
								All
							</th>
							{actions.map(({ id, label: title }) => (
								<th key={id} scope="col" className="w-12 text-center sm:w-20">
									{title}
								</th>
							))}
						</tr>
					</thead>
					<tbody className="divide-y">
						{resources.map((resource) => {
							const offered = available(resource).map(({ id }) => id);
							const on = offered.filter((id) => granted.has(keyOf(resource.id, id)));

							return (
								<tr key={resource.id} className="*:px-1 *:py-3 *:first:pl-4 sm:*:px-4">
									<th scope="row" className="min-w-28 font-medium">
										{resource.label}
										{resource.description ? (
											<span className="block font-normal text-muted-foreground">{resource.description}</span>
										) : null}
									</th>
									<PermissionCell
										label={`All permissions for ${resource.label}`}
										checked={offered.length > 0 && on.length === offered.length}
										indeterminate={on.length > 0 && on.length < offered.length}
										disabled={locked}
										onChange={(next) => change(resource, offered, next)}
									/>
									{actions.map(({ id, label: title }) =>
										offered.includes(id) ? (
											<PermissionCell
												key={id}
												label={`${title}, ${resource.label}`}
												checked={granted.has(keyOf(resource.id, id))}
												disabled={locked}
												onChange={(next) => change(resource, [id], next)}
											/>
										) : (
											<td key={id} className="text-center text-muted-foreground">
												<span className="sr-only">Not available</span>
											</td>
										),
									)}
								</tr>
							);
						})}
					</tbody>
				</table>
			</div>
		</section>
	);
}

function PermissionCell({
	label,
	checked,
	indeterminate,
	disabled,
	onChange,
}: {
	label: string;
	checked: boolean;
	indeterminate?: boolean;
	disabled: boolean;
	onChange: (checked: boolean) => void;
}) {
	return (
		<td>
			<span className="flex justify-center">
				<Checkbox aria-label={label} checked={checked} indeterminate={indeterminate} disabled={disabled} onCheckedChange={onChange} />
			</span>
		</td>
	);
}
