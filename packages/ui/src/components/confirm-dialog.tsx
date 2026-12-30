"use client";

import { AlertDialog } from "@base-ui/react/alert-dialog";
import { type ReactElement, type ReactNode, useState } from "react";
import { Button } from "./button";
import { cn } from "./cn";
import { dialogPopupClass } from "./dialog";
import { Field } from "./field";
import { Input } from "./input";
import { backdropClass, panelClass } from "./styles";

export interface Confirmation {
	title: ReactNode;
	description?: ReactNode;
	confirmLabel?: string;
	cancelLabel?: string;
	danger?: boolean;
	/** Text the person must type before they can confirm. */
	typeToConfirm?: string;
}

export interface ConfirmDialogProps extends Confirmation {
	/** The dialog shows progress while a returned promise runs, and closes once it resolves. */
	onConfirm: () => unknown;
	trigger?: ReactElement;
	open?: boolean;
	onOpenChange?: (open: boolean) => void;
	children?: ReactNode;
}

export function ConfirmDialog({
	title,
	description,
	confirmLabel = "Confirm",
	cancelLabel = "Cancel",
	danger = false,
	typeToConfirm,
	onConfirm,
	trigger,
	open,
	onOpenChange,
	children,
}: ConfirmDialogProps) {
	const [ownOpen, setOwnOpen] = useState(false);
	const [busy, setBusy] = useState(false);
	const [typed, setTyped] = useState("");
	const hasBody = Boolean(children || typeToConfirm);

	function change(next: boolean) {
		if (busy) {
			return;
		}

		setTyped("");
		setOwnOpen(next);
		onOpenChange?.(next);
	}

	async function confirm() {
		setBusy(true);

		try {
			await onConfirm();
			setTyped("");
			setOwnOpen(false);
			onOpenChange?.(false);
		} finally {
			setBusy(false);
		}
	}

	return (
		<AlertDialog.Root open={open ?? ownOpen} onOpenChange={change}>
			{trigger ? <AlertDialog.Trigger render={trigger} /> : null}
			<AlertDialog.Portal>
				<AlertDialog.Backdrop className={backdropClass} />
				<AlertDialog.Popup className={cn(dialogPopupClass, "sm:max-w-md")}>
					<div className={cn(panelClass, "m-1.5 mb-0 grid gap-4 overflow-y-auto rounded-xl p-5")}>
						<div className="grid gap-1.5">
							<AlertDialog.Title className="text-base font-semibold tracking-tight text-balance">
								{title}
							</AlertDialog.Title>
							{description ? (
								<AlertDialog.Description className="text-sm text-pretty text-muted-foreground">
									{description}
								</AlertDialog.Description>
							) : null}
						</div>
						{hasBody ? (
							<div className="grid gap-4">
								{children}
								{typeToConfirm ? (
									<Field
										label={
											<>
												Type <strong className="font-semibold select-all">{typeToConfirm}</strong> to confirm
											</>
										}
									>
										<Input value={typed} onValueChange={setTyped} autoComplete="off" />
									</Field>
								) : null}
							</div>
						) : null}
					</div>
					<div className="flex flex-wrap justify-end gap-2 px-4 py-3">
						<AlertDialog.Close render={<Button variant="ghost" disabled={busy} />}>{cancelLabel}</AlertDialog.Close>
						<Button
							variant={danger ? "danger-solid" : "primary"}
							loading={busy}
							disabled={typeToConfirm !== undefined && typed !== typeToConfirm}
							onClick={() => void confirm()}
						>
							{confirmLabel}
						</Button>
					</div>
				</AlertDialog.Popup>
			</AlertDialog.Portal>
		</AlertDialog.Root>
	);
}
