import { cn } from "./cn";

export type Tone = "neutral" | "brand" | "success" | "warning" | "danger" | "info";

export const toneText: Record<Tone, string> = {
	neutral: "text-muted-foreground",
	brand: "text-selected-strong",
	success: "text-success",
	warning: "text-warning",
	danger: "text-destructive",
	info: "text-info",
};

export const toneFill: Record<Tone, string> = {
	neutral: "bg-muted-foreground",
	brand: "bg-selected",
	success: "bg-success",
	warning: "bg-warning",
	danger: "bg-destructive",
	info: "bg-info",
};

export const toneSoft: Record<Tone, string> = {
	neutral: "bg-muted text-surface-foreground",
	brand: "bg-selected-muted text-selected-strong",
	success: "bg-success-muted text-success",
	warning: "bg-warning-muted text-warning",
	danger: "bg-destructive-muted text-destructive",
	info: "bg-info-muted text-info",
};

export const focusRing = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";

export const fieldFrame = cn(
	"w-full rounded-lg border border-input bg-field text-sm text-foreground outline-none pointer-coarse:text-base",
	"transition-[border-color,box-shadow] duration-150 placeholder:text-muted-foreground hover:border-border-strong",
	"focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/20",
	"focus-within:border-ring focus-within:ring-3 focus-within:ring-ring/20",
	"data-popup-open:border-ring data-popup-open:ring-3 data-popup-open:ring-ring/20",
	"data-disabled:cursor-not-allowed data-disabled:opacity-55",
	"data-invalid:border-destructive data-invalid:ring-destructive/20",
	"aria-invalid:border-destructive aria-invalid:ring-destructive/20",
	"has-aria-invalid:border-destructive has-aria-invalid:ring-destructive/20",
);

export const fieldHeight = "h-9 pointer-coarse:h-11";

const popupMotion = cn(
	"transition-[opacity,scale,translate] duration-150 ease-soft",
	"data-starting-style:opacity-0 data-ending-style:opacity-0 data-ending-style:duration-100",
);

export const floatingSurface = cn(
	"origin-(--transform-origin) rounded-xl bg-popover text-popover-foreground shadow-floating outline-none",
	popupMotion,
	"data-starting-style:scale-[0.97] data-ending-style:scale-[0.98]",
);

export const listSurface = cn(
	floatingSurface,
	"max-h-[min(var(--available-height),22rem)] min-w-(--anchor-width) overflow-y-auto overscroll-contain p-1",
);

export const optionClass = cn(
	"relative flex cursor-default items-center gap-2 rounded-lg px-2.5 py-1.5 text-ui text-popover-foreground outline-none select-none pointer-coarse:py-2.5",
	"data-highlighted:bg-accent data-disabled:pointer-events-none data-disabled:opacity-50",
	"[&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
);

export const optionGroupLabel = "px-2.5 pt-2 pb-1 text-xs font-medium text-muted-foreground";

export const backdropClass = cn(
	"fixed inset-0 z-50 bg-backdrop transition-opacity duration-200 ease-soft",
	"data-starting-style:opacity-0 data-ending-style:opacity-0 data-ending-style:duration-150",
);

export const modalSurface = "bg-surface text-foreground shadow-modal outline-none";

export const panelClass = "bg-card text-card-foreground shadow-raised";

export const trayClass = "bg-surface text-foreground shadow-raised";

export const trayPanelClass = cn(panelClass, "min-w-0 rounded-[inherit]");
