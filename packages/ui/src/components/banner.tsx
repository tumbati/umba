"use client";

import { X } from "lucide-react";
import { type ReactNode, useState } from "react";
import { ToneIcon } from "./alert";
import { IconButton } from "./button";
import { cn } from "./cn";
import { type Tone, toneSoft } from "./styles";

/** Place it above the application shell. */
export function Banner({
	tone = "info",
	title,
	action,
	dismissible = false,
	onDismiss,
	className,
	children,
}: {
	tone?: Tone;
	title?: ReactNode;
	action?: ReactNode;
	dismissible?: boolean;
	/** Called when the banner is dismissed, so that the choice can be stored. */
	onDismiss?: () => void;
	className?: string;
	children?: ReactNode;
}) {
	const [dismissed, setDismissed] = useState(false);

	if (dismissed) {
		return null;
	}

	return (
		<div
			role={tone === "danger" ? "alert" : "status"}
			className={cn("flex w-full items-start gap-3 border-b px-4 py-2.5 text-ui sm:px-6", toneSoft[tone], className)}
		>
			<div className="flex min-w-0 flex-1 flex-wrap items-center gap-x-4 gap-y-2 sm:justify-center">
				<div className="flex min-w-0 items-start gap-2.5">
					<ToneIcon tone={tone} />
					<p className="min-w-0 text-foreground">
						{title ? <strong className="mr-1.5 font-medium">{title}</strong> : null}
						{children}
					</p>
				</div>
				{action ? <div className="-my-1 shrink-0 max-sm:ml-6.5">{action}</div> : null}
			</div>
			{dismissible ? (
				<IconButton
					size="sm"
					label="Dismiss"
					className="-my-1 -mr-2"
					onClick={() => {
						setDismissed(true);
						onDismiss?.();
					}}
				>
					<X aria-hidden="true" />
				</IconButton>
			) : null}
		</div>
	);
}
