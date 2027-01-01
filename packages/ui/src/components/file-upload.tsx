"use client";

import { FileText, Upload, X } from "lucide-react";
import { type DragEvent, type ReactNode, useRef, useState } from "react";
import { IconButton } from "./button";
import { cn } from "./cn";
import { focusRing } from "./styles";

const megabyte = 1024 * 1024;

export function formatFileSize(bytes: number): string {
	return bytes >= megabyte
		? `${(bytes / megabyte).toFixed(1)} MB`
		: `${Math.max(1, Math.round(bytes / 1024))} KB`;
}

function accepts(file: File, accept: readonly string[]): boolean {
	const name = file.name.toLowerCase();

	return (
		accept.length === 0 ||
		accept.some((kind) =>
			kind.startsWith(".")
				? name.endsWith(kind.toLowerCase())
				: kind.endsWith("/*")
					? file.type.startsWith(kind.slice(0, -1))
					: file.type === kind,
		)
	);
}

export interface FileLimits {
	/** File extensions such as ".pdf", or media types such as "image/*". */
	accept?: readonly string[];
	/** In bytes. */
	maxSize?: number;
}

export function fileProblem(file: File, { accept = [], maxSize = 20 * megabyte }: FileLimits): string | null {
	if (!accepts(file, accept)) {
		return `${file.name} is not an accepted type of file.`;
	}

	if (file.size === 0) {
		return `${file.name} is empty.`;
	}

	return file.size > maxSize ? `${file.name} is larger than ${formatFileSize(maxSize)}.` : null;
}

export function FileUpload({
	name,
	accept = [],
	hint,
	multiple = false,
	maxSize = 20 * megabyte,
	required,
	disabled = false,
	onFilesChange,
	className,
}: FileLimits & {
	name?: string;
	hint?: ReactNode;
	multiple?: boolean;
	required?: boolean;
	disabled?: boolean;
	onFilesChange?: (files: File[]) => void;
	className?: string;
}) {
	const field = useRef<HTMLInputElement>(null);
	const depth = useRef(0);
	const [files, setFiles] = useState<File[]>([]);
	const [problems, setProblems] = useState<string[]>([]);
	const [dragging, setDragging] = useState(false);

	function keep(next: File[]) {
		const transfer = new DataTransfer();

		for (const file of next) {
			transfer.items.add(file);
		}

		if (field.current) {
			field.current.files = transfer.files;
		}

		setFiles(next);
		onFilesChange?.(next);
	}

	const problemWith = (file: File) => fileProblem(file, { accept, maxSize });

	function take(list: FileList | null) {
		if (disabled || !list?.length) {
			return;
		}

		const chosen = Array.from(list).slice(0, multiple ? undefined : 1);
		const fitting = chosen.filter((file) => problemWith(file) === null);

		setProblems(chosen.map(problemWith).filter((problem) => problem !== null));
		keep(multiple ? [...files, ...fitting] : fitting.length > 0 ? fitting : files);
	}

	function drag(event: DragEvent, change: number) {
		event.preventDefault();
		depth.current += change;
		setDragging(!disabled && depth.current > 0);
	}

	return (
		<div className={cn("grid gap-2 rounded-xl bg-surface p-2 shadow-raised", className)}>
			<input
				ref={field}
				type="file"
				name={name}
				tabIndex={-1}
				aria-hidden="true"
				className="sr-only"
				accept={accept.join(",")}
				multiple={multiple}
				required={required}
				disabled={disabled}
				onChange={(event) => take(event.target.files)}
			/>
			<button
				type="button"
				disabled={disabled}
				onClick={() => field.current?.click()}
				onDragEnter={(event) => drag(event, 1)}
				onDragLeave={(event) => drag(event, -1)}
				onDragOver={(event) => event.preventDefault()}
				onDrop={(event) => {
					event.preventDefault();
					depth.current = 0;
					setDragging(false);
					take(event.dataTransfer.files);
				}}
				className={cn(
					"grid justify-items-center gap-1 rounded-lg border border-dashed border-border-strong bg-card px-4 py-7 text-center transition-colors",
					"hover:border-muted-foreground disabled:pointer-events-none disabled:opacity-55",
					dragging && "border-selected bg-selected-muted",
					focusRing,
				)}
			>
				<Upload aria-hidden="true" className={cn("mb-1.5 size-5 text-muted-foreground", dragging && "text-selected-strong")} />
				<span className="text-sm font-medium">
					{dragging ? `Release to add ${multiple ? "the files" : "the file"}` : `Drop ${multiple ? "files" : "a file"} here or click to browse`}
				</span>
				<span className="text-ui text-muted-foreground">{hint ?? `Up to ${formatFileSize(maxSize)}`}</span>
			</button>
			{problems.length > 0 ? (
				<ul role="alert" className="grid gap-0.5 px-2 text-ui text-destructive">
					{problems.map((problem) => (
						<li key={problem}>{problem}</li>
					))}
				</ul>
			) : null}
			{files.length > 0 ? (
				<ul className="grid gap-1">
					{files.map((file, index) => (
						<li
							key={`${file.name}-${file.lastModified}-${index}`}
							className="flex items-center gap-2.5 rounded-lg bg-card py-1.5 pr-1.5 pl-3 shadow-raised"
						>
							<FileText aria-hidden="true" className="size-4 shrink-0 text-muted-foreground" />
							<span className="min-w-0 flex-1 truncate text-ui font-medium">{file.name}</span>
							<span className="text-xs text-muted-foreground tabular-nums">{formatFileSize(file.size)}</span>
							<IconButton
								size="sm"
								label={`Remove ${file.name}`}
								disabled={disabled}
								onClick={() => keep(files.filter((_, at) => at !== index))}
							>
								<X aria-hidden="true" />
							</IconButton>
						</li>
					))}
				</ul>
			) : null}
		</div>
	);
}
