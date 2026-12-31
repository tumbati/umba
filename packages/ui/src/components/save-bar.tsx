"use client";

import { type ReactNode, useEffect } from "react";
import { Button } from "./button";
import { cn } from "./cn";
import { panelClass } from "./styles";

/** Place it at the end of the form. */
export function SaveBar({
	open,
	saving = false,
	message = "You have unsaved changes.",
	problem,
	saveLabel = "Save changes",
	discardLabel = "Discard changes",
	onSave,
	onDiscard,
	warnOnLeave = true,
	className,
}: {
	open: boolean;
	saving?: boolean;
	message?: ReactNode;
	/** The reason the last attempt to save failed. */
	problem?: ReactNode;
	saveLabel?: string;
	discardLabel?: string;
	/** Submits the surrounding form when omitted. */
	onSave?: () => void;
	onDiscard: () => void;
	/** Shows the browser warning when the tab is closed or reloaded with unsaved changes. */
	warnOnLeave?: boolean;
	className?: string;
}) {
	useEffect(() => {
		if (!open || !warnOnLeave) {
			return;
		}

		const warn = (event: BeforeUnloadEvent) => event.preventDefault();
		window.addEventListener("beforeunload", warn);
		return () => window.removeEventListener("beforeunload", warn);
	}, [open, warnOnLeave]);

	return (
		<div className={cn("pointer-events-none sticky bottom-[max(1rem,env(safe-area-inset-bottom))] z-30 flex justify-center", className)}>
			<p role="status" className="sr-only">
				{open ? message : null}
			</p>
			{open ? (
				<div
					role="group"
					aria-label="Unsaved changes"
					className={cn(
						panelClass,
						"pointer-events-auto flex w-full max-w-xl flex-wrap items-center gap-x-4 gap-y-2 rounded-xl py-2 pr-2 pl-4 shadow-floating",
						"transition-[opacity,translate] duration-250 ease-soft starting:translate-y-3 starting:opacity-0",
					)}
				>
					<div className="grid min-w-40 flex-1 gap-0.5 text-ui">
						<p aria-hidden="true" className="font-medium">
							{message}
						</p>
						{problem ? (
							<p role="alert" className="text-destructive">
								{problem}
							</p>
						) : null}
					</div>
					<div className="ml-auto flex gap-2">
						<Button variant="ghost" disabled={saving} onClick={onDiscard}>
							{discardLabel}
						</Button>
						<Button variant="primary" loading={saving} type={onSave ? "button" : "submit"} onClick={onSave}>
							{saveLabel}
						</Button>
					</div>
				</div>
			) : null}
		</div>
	);
}
