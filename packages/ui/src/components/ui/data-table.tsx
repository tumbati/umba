"use client";

import { type ColumnDef, flexRender, getCoreRowModel, useReactTable } from "@tanstack/react-table";
import type * as React from "react";
import { cn } from "../../lib/utils";
import { Pagination, PaginationContent, PaginationItem, PaginationNext, PaginationPrevious } from "./pagination";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "./table";

export type { ColumnDef } from "@tanstack/react-table";

export interface DataTablePagination {
	/** Current page, 1-based. */
	page: number;
	/** Total item count across all pages. */
	total: number;
	/** Page size. */
	pageSize: number;
	onPageChange: (page: number) => void;
}

export interface DataTableProps<TData, TValue> {
	columns: ColumnDef<TData, TValue>[];
	data: TData[];
	/** Rendered in a single spanning cell when `data` is empty. */
	empty?: React.ReactNode;
	onRowClick?: (row: TData) => void;
	pagination?: DataTablePagination;
	className?: string;
}

/**
 * A headless-table-backed table. Give it column definitions and rows; it handles rendering, the
 * empty state, and optional row clicks. For anything richer (sorting, selection) build on
 * `useReactTable` directly.
 */
export function DataTable<TData, TValue>({
	columns,
	data,
	empty = "No results.",
	onRowClick,
	pagination,
	className,
}: DataTableProps<TData, TValue>) {
	const table = useReactTable({ data, columns, getCoreRowModel: getCoreRowModel() });

	return (
		<div className="flex flex-col gap-3">
			<Table className={className}>
				<TableHeader>
					{table.getHeaderGroups().map((headerGroup) => (
						<TableRow key={headerGroup.id}>
							{headerGroup.headers.map((header) => (
								<TableHead key={header.id} colSpan={header.colSpan}>
									{header.isPlaceholder
										? null
										: flexRender(header.column.columnDef.header, header.getContext())}
								</TableHead>
							))}
						</TableRow>
					))}
				</TableHeader>
				<TableBody>
					{table.getRowModel().rows.length === 0 ? (
						<TableRow>
							<TableCell colSpan={columns.length} className="h-24 text-center text-muted-foreground">
								{empty}
							</TableCell>
						</TableRow>
					) : (
						table.getRowModel().rows.map((row) => (
							<TableRow
								key={row.id}
								onClick={onRowClick ? () => onRowClick(row.original) : undefined}
								className={cn(onRowClick && "cursor-pointer")}
							>
								{row.getVisibleCells().map((cell) => (
									<TableCell key={cell.id}>
										{flexRender(cell.column.columnDef.cell, cell.getContext())}
									</TableCell>
								))}
							</TableRow>
						))
					)}
				</TableBody>
			</Table>
			{pagination && <DataTablePaginationBar {...pagination} />}
		</div>
	);
}

/** The page control the table renders, exported so a card grid can use the same one. */
export function DataTablePaginationBar({ page, total, pageSize, onPageChange }: DataTablePagination) {
	const pageCount = Math.max(1, Math.ceil(total / Math.max(1, pageSize)));
	const canPrevious = page > 1;
	const canNext = page < pageCount;

	const go = (event: React.MouseEvent, target: number) => {
		event.preventDefault();
		onPageChange(target);
	};

	return (
		<div className="flex items-center justify-between">
			<p className="text-sm text-muted-foreground">
				Page {page} of {pageCount}
			</p>
			<Pagination className="mx-0 w-auto justify-end">
				<PaginationContent>
					<PaginationItem>
						<PaginationPrevious
							href="#"
							aria-disabled={!canPrevious}
							tabIndex={canPrevious ? undefined : -1}
							className={cn(!canPrevious && "pointer-events-none opacity-50")}
							onClick={(event) => canPrevious && go(event, page - 1)}
						/>
					</PaginationItem>
					<PaginationItem>
						<PaginationNext
							href="#"
							aria-disabled={!canNext}
							tabIndex={canNext ? undefined : -1}
							className={cn(!canNext && "pointer-events-none opacity-50")}
							onClick={(event) => canNext && go(event, page + 1)}
						/>
					</PaginationItem>
				</PaginationContent>
			</Pagination>
		</div>
	);
}
