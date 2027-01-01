"use client";

import { Dialog as DialogPrimitive } from "@base-ui/react/dialog";
import { ChevronLeft, ChevronRight, Expand, ImageOff, X } from "lucide-react";
import { type KeyboardEvent, type PointerEvent, type ReactNode, useEffect, useRef, useState } from "react";
import { IconButton } from "./button";
import { cn } from "./cn";
import { EmptyState } from "./empty-state";
import { focusRing } from "./styles";

export interface GalleryImage {
	src: string;
	/** Alternative text that describes the photo. */
	alt: string;
	/** A smaller version of the photo. The full image is used when omitted. */
	thumbnail?: string;
	caption?: string;
}

const swipeDistance = 40;
const dragDistance = 6;

interface ViewProps {
	images: readonly GalleryImage[];
	index: number;
	onIndexChange: (index: number) => void;
}

export function Gallery({
	label,
	images,
	aspect = "4 / 3",
	className,
}: {
	/** The accessible name, such as "Photos of the Toyota Axio". */
	label: string;
	images: readonly GalleryImage[];
	/** The CSS aspect ratio of the main photo. */
	aspect?: string;
	className?: string;
}) {
	const [chosen, setChosen] = useState(0);
	const [open, setOpen] = useState(false);
	const frame = useRef<HTMLElement>(null);
	const index = Math.min(chosen, images.length - 1);
	const view = { images, index, onIndexChange: setChosen };

	if (images.length === 0) {
		return (
			<EmptyState
				icon={<ImageOff aria-hidden="true" />}
				title="No photos available"
				className={cn("w-full rounded-xl bg-surface shadow-raised", className)}
			/>
		);
	}

	return (
		<section ref={frame} aria-label={label} onKeyDown={arrowKeys(view)} className={cn("grid w-full min-w-0 grid-cols-1 gap-2", className)}>
			<Stage {...view} onOpen={() => setOpen(true)} style={{ aspectRatio: aspect }} className="rounded-xl bg-muted shadow-raised" />
			<Thumbnails {...view} />
			<DialogPrimitive.Root open={open} onOpenChange={setOpen}>
				<DialogPrimitive.Portal>
					<DialogPrimitive.Popup
						data-theme="dark"
						finalFocus={() => frame.current?.querySelector<HTMLElement>(":not([inert]) > [data-open-photo]") ?? true}
						onKeyDown={arrowKeys(view)}
						className="fixed inset-0 z-50 flex flex-col bg-background text-foreground outline-none transition-opacity duration-200 ease-soft data-ending-style:opacity-0 data-starting-style:opacity-0"
					>
						<div className="flex h-14 shrink-0 items-center justify-between gap-4 pr-2 pl-4">
							<DialogPrimitive.Title className="truncate text-ui font-medium">{label}</DialogPrimitive.Title>
							<DialogPrimitive.Close
								render={
									<IconButton label="Close">
										<X aria-hidden="true" />
									</IconButton>
								}
							/>
						</div>
						<Stage {...view} contain className="min-h-0 flex-1" />
						<div className="grid shrink-0 justify-items-center gap-3 p-4 pb-[max(1rem,env(safe-area-inset-bottom))]">
							{images[index]?.caption ? <p className="text-center text-ui text-muted-foreground">{images[index].caption}</p> : null}
							<Thumbnails {...view} className="max-w-full" />
						</div>
					</DialogPrimitive.Popup>
				</DialogPrimitive.Portal>
			</DialogPrimitive.Root>
		</section>
	);
}

function arrowKeys({ images, index, onIndexChange }: ViewProps) {
	return (event: KeyboardEvent) => {
		const targets: Record<string, number> = {
			ArrowLeft: index - 1,
			ArrowRight: index + 1,
			Home: 0,
			End: images.length - 1,
		};
		const target = targets[event.key];

		if (target !== undefined) {
			event.preventDefault();
			event.stopPropagation();
			onIndexChange(Math.max(0, Math.min(images.length - 1, target)));
		}
	};
}

function Stage({
	images,
	index,
	onIndexChange,
	onOpen,
	contain = false,
	className,
	style,
}: ViewProps & { onOpen?: () => void; contain?: boolean; className?: string; style?: { aspectRatio: string } }) {
	const start = useRef<number | null>(null);
	const swiped = useRef(false);
	const [offset, setOffset] = useState(0);
	const last = images.length - 1;

	function press(event: PointerEvent) {
		if (event.isPrimary && event.button === 0) {
			start.current = event.clientX;
			swiped.current = false;
		}
	}

	function move(event: PointerEvent) {
		if (start.current === null) {
			return;
		}

		const distance = event.clientX - start.current;

		if (!swiped.current && Math.abs(distance) > dragDistance) {
			swiped.current = true;
			event.currentTarget.setPointerCapture?.(event.pointerId);
		}

		if (swiped.current) {
			const past = (index === 0 && distance > 0) || (index === last && distance < 0);
			setOffset(past ? distance / 4 : distance);
		}
	}

	function release() {
		if (start.current !== null && Math.abs(offset) > swipeDistance) {
			onIndexChange(Math.max(0, Math.min(last, index - Math.sign(offset))));
		}

		start.current = null;
		setOffset(0);
	}

	return (
		<div
			style={style}
			className={cn("group/stage relative touch-pan-y touch-pinch-zoom overflow-hidden select-none", className)}
			onPointerDown={press}
			onPointerMove={move}
			onPointerUp={release}
			onPointerCancel={() => {
				start.current = null;
				setOffset(0);
			}}
		>
			<div
				className={cn("flex h-full", offset === 0 && "transition-transform duration-350 ease-soft")}
				style={{ transform: `translateX(calc(${index * -100}% + ${offset}px))` }}
			>
				{images.map((image, at) => (
					<div key={image.src} inert={at !== index} className="relative h-full w-full shrink-0">
						<img
							src={image.src}
							alt={image.alt}
							draggable={false}
							loading={Math.abs(at - index) > 1 ? "lazy" : "eager"}
							className={cn("size-full", contain ? "object-contain" : "object-cover")}
						/>
						{onOpen ? (
							<button
								type="button"
								data-open-photo=""
								aria-label={`View photo ${at + 1} in full screen`}
								onClick={() => !swiped.current && onOpen()}
								className={cn("absolute inset-0 cursor-zoom-in rounded-[inherit]", focusRing, "focus-visible:-outline-offset-2")}
							/>
						) : null}
					</div>
				))}
			</div>
			{images.length > 1 ? (
				<>
					<Step label="Previous photo" disabled={index === 0} onClick={() => onIndexChange(index - 1)} className="left-3">
						<ChevronLeft aria-hidden="true" />
					</Step>
					<Step label="Next photo" disabled={index === last} onClick={() => onIndexChange(index + 1)} className="right-3">
						<ChevronRight aria-hidden="true" />
					</Step>
				</>
			) : null}
			<p
				role="status"
				className="pointer-events-none absolute right-3 bottom-3 flex h-6 items-center gap-1.5 rounded-md bg-card px-2 text-xs font-medium text-card-foreground tabular-nums shadow-raised"
			>
				{onOpen ? <Expand aria-hidden="true" className="size-3 text-muted-foreground" /> : null}
				<span className="sr-only">Photo </span>
				{index + 1} of {images.length}
			</p>
		</div>
	);
}

function Step({
	className,
	...props
}: {
	label: string;
	disabled: boolean;
	onClick: () => void;
	className: string;
	children: ReactNode;
}) {
	return (
		<IconButton
			variant="secondary"
			className={cn("absolute top-1/2 -translate-y-1/2 rounded-full disabled:opacity-0", className)}
			{...props}
		/>
	);
}

function Thumbnails({ images, index, onIndexChange, className }: ViewProps & { className?: string }) {
	const strip = useRef<HTMLUListElement>(null);

	useEffect(() => {
		const current = strip.current?.children[index];

		if (strip.current && current instanceof HTMLElement) {
			strip.current.scrollLeft = current.offsetLeft - (strip.current.clientWidth - current.offsetWidth) / 2;
		}
	}, [index]);

	return images.length > 1 ? (
		<ul ref={strip} className={cn("relative flex gap-2 overflow-x-auto p-1 [scrollbar-width:none]", className)}>
			{images.map((image, at) => (
				<li key={image.src} className="shrink-0">
					<button
						type="button"
						aria-label={`Show photo ${at + 1}, ${image.alt}`}
						aria-current={at === index || undefined}
						onClick={() => onIndexChange(at)}
						className={cn(
							"block h-12 w-16 overflow-hidden rounded-md bg-muted opacity-70 transition-opacity hover:opacity-100",
							"aria-[current=true]:opacity-100 aria-[current=true]:ring-2 aria-[current=true]:ring-selected",
							focusRing,
						)}
					>
						<img src={image.thumbnail ?? image.src} alt="" loading="lazy" draggable={false} className="size-full object-cover" />
					</button>
				</li>
			))}
		</ul>
	) : null;
}
