import { CircleAlert, CircleCheck, Info, type LucideIcon, TriangleAlert } from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "./cn";
import { type Tone, toneSoft, toneText } from "./styles";

const icons: Record<Tone, LucideIcon> = {
	neutral: Info,
	brand: Info,
	info: Info,
	success: CircleCheck,
	warning: TriangleAlert,
	danger: CircleAlert,
};

export function ToneIcon({ tone, className }: { tone: Tone; className?: string }) {
	const Icon = icons[tone];
	return <Icon aria-hidden="true" className={cn("mt-px size-4 shrink-0", toneText[tone], className)} />;
}

export function Alert({
	tone = "info",
	title,
	action,
	className,
	children,
}: {
	tone?: Tone;
	title?: ReactNode;
	action?: ReactNode;
	className?: string;
	children?: ReactNode;
}) {
	return (
		<div
			role={tone === "danger" ? "alert" : "status"}
			className={cn("flex items-start gap-2.5 rounded-xl px-3.5 py-3 text-ui", toneSoft[tone], className)}
		>
			<ToneIcon tone={tone} />
			<div className="grid min-w-0 flex-1 gap-0.5">
				{title ? <p className="font-medium">{title}</p> : null}
				{children ? <div className="text-foreground">{children}</div> : null}
			</div>
			{action ? <div className="-my-1 shrink-0">{action}</div> : null}
		</div>
	);
}
