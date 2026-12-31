"use client";

import { Check, Pencil, X } from "lucide-react";
import { type KeyboardEvent, type ReactNode, useEffect, useId, useRef, useState } from "react";
import { IconButton } from "./button";
import { cn } from "./cn";
import { Input } from "./input";
import { focusRing } from "./styles";

export function InlineEdit({
	label,
	value,
	onSave,
	validate,
	placeholder = "Not provided",
	disabled = false,
	className,
	children,
}: {
	/** Used in accessible names and messages, such as "car name". */
	label: string;
	value: string;
	/** The field stays open until a returned promise resolves. */
	onSave: (value: string) => unknown;
	/** Returns an error message, or nothing when the value is valid. */
	validate?: (value: string) => string | null | undefined;
	placeholder?: string;
	disabled?: boolean;
	className?: string;
	/** Replaces the plain text display of the value. */
	children?: ReactNode;
}) {
	const [draft, setDraft] = useState<string | null>(null);
	const [problem, setProblem] = useState<string | null>(null);
	const [saving, setSaving] = useState(false);
	const button = useRef<HTMLButtonElement>(null);
	const edited = useRef(false);
	const problemId = useId();
	const editing = draft !== null;

	useEffect(() => {
		if (!editing && edited.current) {
			button.current?.focus();
		}

		edited.current = editing;
	}, [editing]);

	function close() {
		setDraft(null);
		setProblem(null);
	}

	async function save() {
		const next = (draft ?? "").trim();
		const wrong = validate?.(next);

		if (wrong) {
			setProblem(wrong);
			return;
		}

		if (next === value) {
			close();
			return;
		}

		setSaving(true);

		try {
			await onSave(next);
			close();
		} catch {
			setProblem(`Unable to save the ${label}. Try again.`);
		} finally {
			setSaving(false);
		}
	}

	function press(event: KeyboardEvent) {
		if (event.nativeEvent.isComposing || (event.key !== "Enter" && event.key !== "Escape")) {
			return;
		}

		event.preventDefault();
		event.stopPropagation();

		if (saving) {
			return;
		}

		if (event.key === "Enter") {
			save();
		} else {
			close();
		}
	}

	if (!editing) {
		return (
			<button
				ref={button}
				type="button"
				disabled={disabled}
				onClick={() => setDraft(value)}
				className={cn(
					"group -mx-2 inline-flex max-w-full items-center gap-2 rounded-lg px-2 py-1 text-left text-ui transition-colors enabled:hover:bg-accent",
					focusRing,
					className,
				)}
			>
				<span className={cn("min-w-0 truncate", !value && "text-muted-foreground")}>
					{value ? (children ?? value) : placeholder}
				</span>
				<span className="sr-only">, edit {label}</span>
				{disabled ? null : (
					<Pencil
						aria-hidden="true"
						className="size-3.5 shrink-0 text-muted-foreground opacity-50 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100 pointer-coarse:opacity-100"
					/>
				)}
			</button>
		);
	}

	return (
		<div className={cn("grid w-full gap-1.5", className)}>
			<div className="flex items-center gap-1">
				<Input
					autoFocus
					aria-label={label}
					aria-invalid={problem ? true : undefined}
					aria-describedby={problem ? problemId : undefined}
					readOnly={saving}
					value={draft}
					onFocus={(event) => event.currentTarget.select()}
					onKeyDown={press}
					onValueChange={(next) => {
						setDraft(next);
						setProblem(null);
					}}
				/>
				<IconButton label={`Save ${label}`} loading={saving} onClick={save}>
					<Check aria-hidden="true" />
				</IconButton>
				<IconButton label="Cancel editing" disabled={saving} onClick={close}>
					<X aria-hidden="true" />
				</IconButton>
			</div>
			{problem ? (
				<p id={problemId} role="alert" className="text-ui text-destructive">
					{problem}
				</p>
			) : null}
		</div>
	);
}
