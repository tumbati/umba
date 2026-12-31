import type { ReactNode } from "react";
import { cn } from "./cn";
import { type Tone, toneFill, toneSoft } from "./styles";

export interface TimelineEntry {
	id: string;
	title: ReactNode;
	meta?: ReactNode;
	body?: ReactNode;
	icon?: ReactNode;
	tone?: Tone;
}

export function Timeline({ entries, className }: { entries: TimelineEntry[]; className?: string }) {
	return (
		<ol className={cn("grid", className)}>
			{entries.map(({ id, title, meta, body, icon, tone = "neutral" }) => (
				<li key={id} className="group/entry grid grid-cols-[1.5rem_minmax(0,1fr)] gap-x-3">
					<div className="flex flex-col items-center">
						{icon ? (
							<span className={cn("flex size-6 items-center justify-center rounded-full [&_svg]:size-3.5", toneSoft[tone])}>
								{icon}
							</span>
						) : (
							<span className="flex size-6 items-center justify-center">
								<span className={cn("size-2 rounded-full", toneFill[tone])} />
							</span>
						)}
						<span aria-hidden="true" className="w-px flex-1 bg-border group-last/entry:hidden" />
					</div>
					<div className="grid gap-0.5 pt-0.5 pb-6 text-ui group-last/entry:pb-0">
						<p className="font-medium">{title}</p>
						{meta ? <p className="text-muted-foreground">{meta}</p> : null}
						{body ? <div className="mt-1.5 text-surface-foreground">{body}</div> : null}
					</div>
				</li>
			))}
		</ol>
	);
}
