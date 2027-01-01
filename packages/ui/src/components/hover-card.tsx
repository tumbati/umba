"use client";

import { PreviewCard } from "@base-ui/react/preview-card";
import { type ReactElement, type ReactNode, useEffect, useRef, useState } from "react";
import { cn } from "./cn";
import { SkeletonText } from "./skeleton";
import { floatingSurface } from "./styles";

type Placement = Pick<PreviewCard.Positioner.Props, "side" | "align" | "sideOffset">;

type Loaded = { status: "idle" | "loading" | "failed" } | { status: "ready"; content: ReactNode };

/** A touch follows the link, so show only details that the linked page also has. */
export function HoverCard({
	trigger,
	load,
	open,
	defaultOpen = false,
	onOpenChange,
	delay = 400,
	closeDelay = 200,
	side = "bottom",
	align = "start",
	sideOffset = 6,
	className,
	children,
}: Placement & {
	/** The link that the card describes. */
	trigger: ReactElement;
	/** Fetches the content the first time the card opens. Used instead of `children`. */
	load?: () => Promise<ReactNode>;
	open?: boolean;
	defaultOpen?: boolean;
	onOpenChange?: (open: boolean) => void;
	/** Milliseconds before the card opens on hover. */
	delay?: number;
	/** Milliseconds before the card closes after the pointer leaves. */
	closeDelay?: number;
	className?: string;
	children?: ReactNode;
}) {
	const [loaded, setLoaded] = useState<Loaded>({ status: "idle" });
	const pending = useRef(false);

	async function fetchContent() {
		if (!load || pending.current || loaded.status === "ready") {
			return;
		}

		pending.current = true;
		setLoaded({ status: "loading" });

		try {
			setLoaded({ status: "ready", content: await load() });
		} catch {
			setLoaded({ status: "failed" });
		} finally {
			pending.current = false;
		}
	}

	return (
		<PreviewCard.Root open={open} defaultOpen={defaultOpen} onOpenChange={onOpenChange}>
			<PreviewCard.Trigger delay={delay} closeDelay={closeDelay} render={trigger} />
			<PreviewCard.Portal>
				<PreviewCard.Positioner side={side} align={align} sideOffset={sideOffset} collisionPadding={8} className="z-50">
					<PreviewCard.Popup
						className={cn(floatingSurface, "max-h-(--available-height) w-72 max-w-(--available-width) overflow-y-auto p-4 text-sm", className)}
					>
						{load ? <LoadedContent loaded={loaded} onOpen={() => void fetchContent()} /> : children}
					</PreviewCard.Popup>
				</PreviewCard.Positioner>
			</PreviewCard.Portal>
		</PreviewCard.Root>
	);
}

function LoadedContent({ loaded, onOpen }: { loaded: Loaded; onOpen: () => void }) {
	useEffect(onOpen, []);

	if (loaded.status === "ready") {
		return loaded.content;
	}

	return loaded.status === "failed" ? (
		<p role="alert" className="text-ui text-destructive">
			Unable to load the details.
		</p>
	) : (
		<SkeletonText />
	);
}
