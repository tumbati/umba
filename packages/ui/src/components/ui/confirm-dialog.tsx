"use client";

import type * as React from "react";
import {
	AlertDialog,
	AlertDialogAction,
	AlertDialogCancel,
	AlertDialogContent,
	AlertDialogDescription,
	AlertDialogFooter,
	AlertDialogHeader,
	AlertDialogTitle,
	AlertDialogTrigger,
} from "./alert-dialog";
import type { Button } from "./button";
import { Spinner } from "./spinner";

export interface ConfirmDialogProps {
	title: React.ReactNode;
	description?: React.ReactNode;
	/** Extra body content between the description and the buttons, e.g. a reason field. */
	children?: React.ReactNode;
	confirmLabel?: string;
	cancelLabel?: string;
	confirmVariant?: React.ComponentProps<typeof Button>["variant"];
	loading?: boolean;
	onConfirm: () => void;
	/** Controlled open state. Omit both to use `trigger` for an uncontrolled dialog. */
	open?: boolean;
	onOpenChange?: (open: boolean) => void;
	/** The element that opens the dialog when uncontrolled. */
	trigger?: React.ReactElement;
}

/**
 * A confirm/deny dialog built from one declaration, so callers pass a title and an `onConfirm`
 * instead of assembling the AlertDialog parts each time. The confirm button does not auto-close, so
 * an async action can keep it open (drive `loading`, then close via `onOpenChange` on success).
 */
export function ConfirmDialog({
	title,
	description,
	children,
	confirmLabel = "Confirm",
	cancelLabel = "Cancel",
	confirmVariant,
	loading = false,
	onConfirm,
	open,
	onOpenChange,
	trigger,
}: ConfirmDialogProps) {
	return (
		<AlertDialog open={open} onOpenChange={onOpenChange}>
			{trigger && <AlertDialogTrigger render={trigger} />}
			<AlertDialogContent>
				<AlertDialogHeader>
					<AlertDialogTitle>{title}</AlertDialogTitle>
					{description && <AlertDialogDescription>{description}</AlertDialogDescription>}
				</AlertDialogHeader>
				{children}
				<AlertDialogFooter>
					<AlertDialogCancel>{cancelLabel}</AlertDialogCancel>
					<AlertDialogAction variant={confirmVariant} disabled={loading} onClick={onConfirm}>
						{loading && <Spinner className="size-4" />}
						{confirmLabel}
					</AlertDialogAction>
				</AlertDialogFooter>
			</AlertDialogContent>
		</AlertDialog>
	);
}
