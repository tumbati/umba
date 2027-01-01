import { cn, Typeset } from "@tumbati/umba-ui";
import { ArrowLeft, ArrowRight } from "lucide-react";
import type { ReactNode } from "react";
import { Link } from "react-router";
import type { Page } from "./lib/pages";

export const gutter = "px-4 sm:px-8 lg:px-12";

export function PageIntro({ title, description }: { title: string; description: string }) {
	return (
		<header className={cn("grid gap-3 border-b py-10 lg:py-14", gutter)}>
			<h1 className="text-4xl font-semibold tracking-[-0.05em] text-balance">{title}</h1>
			<p className="max-w-2xl text-lg text-pretty text-muted-foreground">{description}</p>
		</header>
	);
}

export function PageSection({
	id,
	title,
	description,
	children,
}: {
	id?: string;
	title: string;
	description?: string;
	children: ReactNode;
}) {
	return (
		<section
			id={id}
			className={cn("grid min-w-0 scroll-mt-14 grid-cols-1 gap-6 border-b py-10 last:border-b-0 lg:py-12", gutter)}
		>
			<div className="grid gap-1.5">
				<h2 className="text-xl font-semibold tracking-[-0.035em]">{title}</h2>
				{description ? <p className="max-w-2xl text-sm text-pretty text-muted-foreground">{description}</p> : null}
			</div>
			{children}
		</section>
	);
}

export function StepList({ steps }: { steps: { title: string; body: ReactNode }[] }) {
	return (
		<ol className="grid min-w-0 max-w-3xl grid-cols-1">
			{steps.map(({ title, body }, index) => (
				<li key={title} className="group/step grid grid-cols-[1.75rem_minmax(0,1fr)] gap-x-4">
					<div aria-hidden="true" className="flex flex-col items-center gap-2">
						<span className="flex size-7 items-center justify-center rounded-full bg-card text-xs font-medium shadow-raised">{index + 1}</span>
						<span className="w-px flex-1 bg-border group-last/step:hidden" />
					</div>
					<div className="grid min-w-0 grid-cols-1 gap-4 pb-10 group-last/step:pb-0">
						<h3 className="pt-0.5 font-semibold tracking-tight">{title}</h3>
						<Typeset size="sm">{body}</Typeset>
					</div>
				</li>
			))}
		</ol>
	);
}

type Neighbour = Pick<Page, "title" | "href">;

export function PageTurner({ previous, next }: { previous?: Neighbour; next?: Neighbour }) {
	return (
		<nav aria-label="Next and previous pages" className="-mt-px grid grid-cols-2 divide-x border-t">
			{previous ? (
				<Turn {...previous} label="Previous" icon={<ArrowLeft aria-hidden="true" />} />
			) : (
				<span />
			)}
			{next ? (
				<Turn {...next} label="Next" icon={<ArrowRight aria-hidden="true" />} className="justify-items-end text-right [&>:first-child]:flex-row-reverse" />
			) : (
				<span />
			)}
		</nav>
	);
}

function Turn({ title, href, label, icon, className }: Neighbour & { label: string; icon: ReactNode; className?: string }) {
	return (
		<Link
			to={href}
			prefetch="intent"
			className={cn(
				"grid gap-1 py-8 outline-none transition-colors hover:bg-card focus-visible:ring-3 focus-visible:ring-ring/30 focus-visible:ring-inset",
				gutter,
				className,
			)}
		>
			<span className="flex items-center gap-1.5 text-ui text-muted-foreground [&_svg]:size-3.5">
				{icon}
				{label}
			</span>
			<span className="font-medium tracking-tight">{title}</span>
		</Link>
	);
}
