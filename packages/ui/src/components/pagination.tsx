"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { IconButton } from "./button";
import { cn } from "./cn";
import { Select } from "./select";

export interface PaginationProps {
	/** Counted from one. */
	page: number;
	pageSize: number;
	total: number;
	onPageChange: (page: number) => void;
	onPageSizeChange?: (pageSize: number) => void;
	pageSizes?: readonly number[];
	className?: string;
}

export function Pagination({
	page,
	pageSize,
	total,
	onPageChange,
	onPageSizeChange,
	pageSizes = [10, 25, 50, 100],
	className,
}: PaginationProps) {
	const pages = Math.max(1, Math.ceil(total / pageSize));
	const first = total === 0 ? 0 : (page - 1) * pageSize + 1;
	const last = Math.min(total, page * pageSize);
	const sizes = [...new Set([...pageSizes, pageSize])].sort((a, b) => a - b);

	return (
		<nav
			aria-label="Pagination"
			className={cn("flex w-full flex-wrap items-center justify-between gap-x-4 gap-y-2 text-ui text-muted-foreground tabular-nums", className)}
		>
			<span>
				{first.toLocaleString()} to {last.toLocaleString()} of {total.toLocaleString()}
			</span>
			<div className="flex items-center gap-3">
				{onPageSizeChange ? (
					<Select
						size="sm"
						aria-label="Rows per page"
						className="w-auto"
						value={String(pageSize)}
						options={sizes.map((size) => ({ value: String(size), label: `${size} rows` }))}
						onValueChange={(size) => onPageSizeChange(Number(size))}
					/>
				) : null}
				<span>
					Page {page.toLocaleString()} of {pages.toLocaleString()}
				</span>
				<div className="flex gap-1">
					<IconButton
						size="sm"
						variant="secondary"
						label="Previous page"
						disabled={page <= 1}
						onClick={() => onPageChange(page - 1)}
					>
						<ChevronLeft aria-hidden="true" />
					</IconButton>
					<IconButton
						size="sm"
						variant="secondary"
						label="Next page"
						disabled={page >= pages}
						onClick={() => onPageChange(page + 1)}
					>
						<ChevronRight aria-hidden="true" />
					</IconButton>
				</div>
			</div>
		</nav>
	);
}
