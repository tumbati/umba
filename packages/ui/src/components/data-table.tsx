"use client";

import { ArrowDown, ArrowUp, ChevronsUpDown } from "lucide-react";
import { cloneElement, type ReactElement, type ReactNode, useMemo, useState } from "react";
import { Alert } from "./alert";
import { Button } from "./button";
import { Checkbox } from "./checkbox";
import { cn } from "./cn";
import { EmptyState } from "./empty-state";
import { ActionMenu, type MenuItems } from "./menu";
import { Pagination, type PaginationProps } from "./pagination";
import { Skeleton } from "./skeleton";
import { focusRing, panelClass } from "./styles";

export interface Column<Row> {
	key: string;
	header: string;
	/** Draws the cell. Without it the row's own value under `key` is shown. */
	cell?: (row: Row) => ReactNode;
	/** The value to sort by. Set it to true to sort by the row's own value under `key`. */
	sort?: true | ((row: Row) => string | number | Date | null | undefined);
	align?: "left" | "right";
	className?: string;
}

export interface Sort {
	key: string;
	direction: "asc" | "desc";
}

export interface DataTableProps<Row> {
	/** The table's name, announced to screen readers. */
	label: string;
	columns: readonly Column<Row>[];
	rows: readonly Row[];
	rowKey: (row: Row) => string;
	/** What a row is called, used to name its checkbox and menu. */
	rowName?: (row: Row) => string;
	/** The link a row opens, such as a router link. The whole row becomes its target. */
	rowLink?: (row: Row) => ReactElement<Record<string, unknown>>;
	rowActions?: (row: Row) => MenuItems;
	toolbar?: ReactNode;
	selected?: ReadonlySet<string>;
	onSelectedChange?: (selected: Set<string>) => void;
	/** Replaces the toolbar while rows are selected. */
	selectionActions?: ReactNode;
	/** Rows per page when the table holds every row. */
	pageSize?: number;
	/** Set when the server holds the rows, so the table neither sorts nor pages them itself. */
	server?: Omit<PaginationProps, "className"> & { sort?: Sort | null; onSortChange?: (sort: Sort) => void };
	loading?: boolean;
	error?: { message: string; onRetry?: () => void } | null;
	empty?: ReactNode;
	density?: "regular" | "compact";
	className?: string;
}

function ownValue<Row>(row: Row, key: string): unknown {
	return (row as Record<string, unknown>)[key];
}

function compare(a: unknown, b: unknown): number {
	if (a instanceof Date && b instanceof Date) {
		return a.getTime() - b.getTime();
	}

	return typeof a === "number" && typeof b === "number"
		? a - b
		: String(a).localeCompare(String(b), undefined, { numeric: true, sensitivity: "base" });
}

function sortRows<Row>(rows: readonly Row[], columns: readonly Column<Row>[], sort: Sort | null): readonly Row[] {
	const by = columns.find((column) => column.key === sort?.key)?.sort;

	if (!sort || !by) {
		return rows;
	}

	const valueOf = (row: Row) => (by === true ? ownValue(row, sort.key) : by(row));
	const turn = sort.direction === "asc" ? 1 : -1;

	return [...rows].sort((left, right) => {
		const a = valueOf(left) ?? null;
		const b = valueOf(right) ?? null;

		if (a === null || b === null) {
			return a === b ? 0 : a === null ? 1 : -1;
		}

		return compare(a, b) * turn;
	});
}

export function DataTable<Row>({
	label,
	columns,
	rows,
	rowKey,
	rowName = rowKey,
	rowLink,
	rowActions,
	toolbar,
	selected,
	onSelectedChange,
	selectionActions,
	pageSize = 25,
	server,
	loading = false,
	error,
	empty,
	density = "regular",
	className,
}: DataTableProps<Row>) {
	const [localSort, setLocalSort] = useState<Sort | null>(null);
	const [localPage, setLocalPage] = useState(1);
	const [localSize, setLocalSize] = useState(pageSize);

	const sort = server ? (server.sort ?? null) : localSort;
	const ordered = useMemo(
		() => (server ? rows : sortRows(rows, columns, localSort)),
		[server, rows, columns, localSort],
	);
	const pages = Math.max(1, Math.ceil(rows.length / localSize));
	const page = Math.min(localPage, pages);
	const shown = server ? ordered : ordered.slice((page - 1) * localSize, page * localSize);

	const pagination: PaginationProps = server ?? {
		page,
		pageSize: localSize,
		total: rows.length,
		onPageChange: setLocalPage,
		onPageSizeChange: (size) => {
			setLocalSize(size);
			setLocalPage(1);
		},
	};
	const paged = server ? server.total > 0 : rows.length > pageSize;

	function changeSort(key: string) {
		const next: Sort = { key, direction: sort?.key === key && sort.direction === "asc" ? "desc" : "asc" };

		if (server) {
			server.onSortChange?.(next);
		} else {
			setLocalSort(next);
			setLocalPage(1);
		}
	}

	const selectable = selected !== undefined && onSelectedChange !== undefined;
	const keys = shown.map(rowKey);
	const chosen = selectable ? keys.filter((key) => selected.has(key)).length : 0;

	function select(changed: string[], on: boolean) {
		const next = new Set(selected);

		for (const key of changed) {
			if (on) {
				next.add(key);
			} else {
				next.delete(key);
			}
		}

		onSelectedChange?.(next);
	}

	const padding = density === "compact" ? "px-3 py-1.5" : "px-4 py-2.5";
	const edge = density === "compact" ? "py-1" : "py-1.5";
	const width = columns.length + (selectable ? 1 : 0) + (rowActions ? 1 : 0);
	const waiting = loading && shown.length === 0;
	const selecting = selectable && selected.size > 0;

	return (
		<div className={cn("min-w-0 rounded-2xl bg-surface p-1 shadow-raised", className)}>
			{toolbar || selecting ? (
				<div className="flex min-h-12 flex-wrap items-center gap-2 px-2 pt-1 pb-2">
					{selecting ? (
						<>
							<span role="status" className="px-1 text-ui font-medium tabular-nums">
								{selected.size.toLocaleString()} selected
							</span>
							<Button size="sm" variant="ghost" onClick={() => onSelectedChange?.(new Set())}>
								Clear
							</Button>
							<div className="ml-auto flex flex-wrap items-center gap-2">{selectionActions}</div>
						</>
					) : (
						toolbar
					)}
				</div>
			) : null}

			<div className={cn(panelClass, "relative overflow-x-auto rounded-xl")}>
				{error ? (
					<Alert
						tone="danger"
						title="The data could not be loaded."
						className="m-3"
						action={
							error.onRetry ? (
								<Button size="sm" onClick={error.onRetry}>
									Try again
								</Button>
							) : undefined
						}
					>
						{error.message}
					</Alert>
				) : (
					<table aria-label={label} aria-busy={loading || undefined} className="w-full border-collapse text-left text-ui">
						<thead>
							<tr className="border-b">
								{selectable ? (
									<th scope="col" className={cn(padding, "w-px pr-0")}>
										<Checkbox
											aria-label="Select every row on this page"
											checked={chosen > 0 && chosen === keys.length}
											indeterminate={chosen > 0 && chosen < keys.length}
											disabled={keys.length === 0}
											onCheckedChange={(on) => select(keys, on)}
										/>
									</th>
								) : null}
								{columns.map((column) => (
									<Heading
										key={column.key}
										column={column}
										sort={sort}
										onSort={changeSort}
										className={cn(padding, column.className)}
									/>
								))}
								{rowActions ? (
									<th scope="col" className="w-px">
										<span className="sr-only">Actions</span>
									</th>
								) : null}
							</tr>
						</thead>
						<tbody className={cn("divide-y transition-opacity", loading && !waiting && "opacity-50")}>
							{waiting
								? Array.from({ length: Math.min(pagination.pageSize, 6) }, (_, index) => (
										<tr key={index}>
											{Array.from({ length: width }, (_, cell) => (
												<td key={cell} className={padding}>
													<Skeleton className="my-0.5 w-3/4" />
												</td>
											))}
										</tr>
									))
								: shown.map((row) => {
										const key = rowKey(row);
										const picked = selectable && selected.has(key);

										return (
											<tr
												key={key}
												data-selected={picked || undefined}
												className="relative transition-colors hover:bg-surface data-selected:bg-selected-muted"
											>
												{selectable ? (
													<td className={cn(padding, "relative z-1 pr-0")}>
														<Checkbox
															aria-label={`Select ${rowName(row)}`}
															checked={picked}
															onCheckedChange={(on) => select([key], on)}
														/>
													</td>
												) : null}
												{columns.map((column, index) => (
													<Cell
														key={column.key}
														column={column}
														row={row}
														link={index === 0 ? rowLink?.(row) : undefined}
														className={cn(padding, column.className)}
													/>
												))}
												{rowActions ? (
													<td className={cn(edge, "relative z-1 pr-2 text-right")}>
														<ActionMenu label={`Actions for ${rowName(row)}`} items={rowActions(row)} />
													</td>
												) : null}
											</tr>
										);
									})}
							{!waiting && shown.length === 0 ? (
								<tr>
									<td colSpan={width}>{empty ?? <EmptyState title="Nothing to show" />}</td>
								</tr>
							) : null}
						</tbody>
					</table>
				)}
			</div>

			{paged && !error ? <Pagination {...pagination} className="px-3 pt-2 pb-1" /> : null}
		</div>
	);
}

function Heading<Row>({
	column,
	sort,
	onSort,
	className,
}: {
	column: Column<Row>;
	sort: Sort | null;
	onSort: (key: string) => void;
	className?: string;
}) {
	const active = sort?.key === column.key;
	const Icon = active ? (sort.direction === "asc" ? ArrowUp : ArrowDown) : ChevronsUpDown;

	return (
		<th
			scope="col"
			aria-sort={active ? (sort.direction === "asc" ? "ascending" : "descending") : undefined}
			className={cn(
				"font-medium whitespace-nowrap text-muted-foreground",
				column.align === "right" && "text-right",
				className,
			)}
		>
			{column.sort ? (
				<button
					type="button"
					onClick={() => onSort(column.key)}
					className={cn(
						"inline-flex items-center gap-1 rounded-sm transition-colors hover:text-foreground",
						active && "text-foreground",
						focusRing,
					)}
				>
					{column.header}
					<Icon aria-hidden="true" className={cn("size-3", !active && "opacity-50")} />
				</button>
			) : (
				column.header
			)}
		</th>
	);
}

function Cell<Row>({
	column,
	row,
	link,
	className,
}: {
	column: Column<Row>;
	row: Row;
	link?: ReactElement<Record<string, unknown>>;
	className?: string;
}) {
	const content = column.cell ? column.cell(row) : (ownValue(row, column.key) as ReactNode);

	return (
		<td className={cn(column.align === "right" && "text-right tabular-nums", className)}>
			{link
				? cloneElement(
						link,
						{
							className:
								"font-medium outline-none after:absolute after:inset-0 focus-visible:after:rounded-md focus-visible:after:ring-2 focus-visible:after:ring-ring focus-visible:after:ring-inset",
						},
						content,
					)
				: content}
		</td>
	);
}
