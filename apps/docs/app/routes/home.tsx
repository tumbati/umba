import { Badge, Button, CopyField, cn } from "@tumbati/umba-ui";
import { ArrowRight, Contrast, Database, Hand, Keyboard, Link2, TextCursorInput } from "lucide-react";
import type { ReactNode } from "react";
import { Link } from "react-router";
import { dialog } from "~/examples/overlays";
import { Dashboard } from "~/landing/dashboard";
import { Gallery } from "~/landing/gallery";
import { SiteFrame } from "~/landing/site-frame";
import { Wall } from "~/landing/wall";
import { entries } from "~/lib/catalog";
import { snippets } from "~/lib/source.server";
import { LogoDrawing } from "~/logo";
import { gutter } from "~/page";
import { SnippetBlock } from "~/snippet";
import { ThemeStudio } from "~/theme-studio";
import type { Route } from "./+types/home";

const install = "pnpm add @tumbati/umba-ui";

export const loader = () =>
	snippets({
		dialog: [
			"tsx",
			`<Dialog
  trigger={<Button variant="primary">Add a car</Button>}
  title="Add a car"
  description="Copy the details from the dealer's page."
  form={<form action={addCar} />}
  footer={
    <>
      <DialogClose />
      <Button type="submit" variant="primary">
        Add car
      </Button>
    </>
  }
>
  <Field label="Name" required>
    <Input name="name" required />
  </Field>
</Dialog>`,
		],
		install: ["bash", install],
		styles: ["css", `@import "tailwindcss";\n@import "@tumbati/umba-ui/styles.css";`],
		use: ["tsx", `import { Button } from "@tumbati/umba-ui";\n\n<Button variant="primary">Save</Button>`],
	});

const facts = [
	{ figure: String(entries.length), text: "components documented with code and props" },
	{ figure: "1", text: "import for each whole job" },
	{ figure: "2", text: "looks, light and dark, from one theme" },
	{ figure: "4.5:1", text: "contrast or better for the theme's text, checked by tests" },
];

const details = [
	{ icon: Keyboard, title: "Keyboard first", text: "Every control can be reached and used without a pointer, and focus is always visible." },
	{ icon: TextCursorInput, title: "Real form fields", text: "Selects, dates and uploads post their values like any other field." },
	{ icon: Database, title: "Ready for a server", text: "Tables sort and page on the server, and comboboxes search it as people type." },
	{ icon: Link2, title: "Any router", text: "Buttons, tabs and table rows take the link your router provides." },
	{ icon: Hand, title: "Made for touch", text: "Controls grow on touch screens, and dialogs become sheets on phones." },
	{ icon: Contrast, title: "Easy on the eyes", text: "Motion stops for people who ask for less, and states are written as well as coloured." },
];

const steps = [
	{ key: "install", title: "Install the package" },
	{ key: "styles", title: "Import the theme" },
	{ key: "use", title: "Use a component" },
] as const;

export default function Home({ loaderData }: Route.ComponentProps) {
	return (
		<SiteFrame>
			<section className="grid items-center border-b lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)]">
				<div className={cn("grid justify-items-start gap-6 py-14 lg:py-24", gutter)}>
					<Link
						to="/docs/changelog"
						className="inline-flex items-center gap-2 rounded-full bg-card py-1 pr-3 pl-1 text-ui shadow-raised outline-none transition-colors hover:bg-accent focus-visible:ring-3 focus-visible:ring-ring/30"
					>
						<Badge tone="brand">New</Badge>
						Typeset, guides and props
						<ArrowRight aria-hidden="true" className="size-3.5 text-muted-foreground" />
					</Link>
					<h1 className="text-5xl leading-[1.02] font-medium tracking-[-0.06em] text-balance sm:text-6xl xl:text-7xl">
						One interface for everything Tumbati builds
					</h1>
					<p className="max-w-lg text-lg text-pretty text-muted-foreground">
						React components that share one theme. Each does a whole job in a single import, works from the keyboard and
						follows light and dark on its own.
					</p>
					<div className="flex w-full flex-wrap items-center gap-3">
						<Button variant="primary" render={<Link to="/docs/installation" prefetch="intent" />}>
							Get started
							<ArrowRight aria-hidden="true" />
						</Button>
						<Button render={<Link to="/components" prefetch="intent" />}>Browse components</Button>
						<CopyField label="the install command" value={install} className="w-full max-w-72" />
					</div>
				</div>
				<LogoDrawing className="w-full max-lg:hidden" />
			</section>

			<dl className="grid grid-cols-2 gap-px border-b bg-border lg:grid-cols-4">
				{facts.map(({ figure, text }) => (
					<div key={text} className={cn("flex flex-col-reverse justify-end gap-1 bg-background py-8", gutter)}>
						<dt className="text-ui text-pretty text-muted-foreground">{text}</dt>
						<dd className="text-3xl font-semibold tracking-[-0.05em]">{figure}</dd>
					</div>
				))}
			</dl>

			<Band
				id="screens"
				title="Not pictures. Try them."
				text="Every panel here is built from Umba and nothing else. Type in the fields, open the menus and change the theme at the top."
			>
				<Wall />
			</Band>

			<Band
				title="A dialog is one component"
				text="Say what the title, the fields and the buttons are. The layout, the focus and the way it closes come with it."
				link={{ label: "Why it works this way", href: "/docs" }}
			>
				<div className="grid min-w-0 overflow-hidden rounded-xl shadow-raised lg:grid-cols-2">
					<SnippetBlock snippet={loaderData.dialog} className="rounded-none shadow-none" />
					<div className="flex min-h-56 items-center justify-center max-lg:border-t lg:border-l">
						<dialog.Default />
					</div>
				</div>
			</Band>

			<Band
				title="Change the theme, not the components"
				text="Pick a colour and a corner. Everything in the preview follows, and the stylesheet is ready to copy."
				link={{ label: "Read the theming guide", href: "/docs/theming" }}
			>
				<ThemeStudio />
			</Band>

			<Band
				title="Built for real work"
				text="Sort, search, filter and select. The figures, charts and tables are designed to be read together."
				link={{ label: "See the data table", href: "/components/data-table" }}
			>
				<Dashboard />
			</Band>

			<ul className="grid gap-px border-b bg-border sm:grid-cols-2 lg:grid-cols-3">
				{details.map(({ icon: Icon, title, text }) => (
					<li key={title} className={cn("grid content-start gap-1.5 bg-background py-10", gutter)}>
						<Icon aria-hidden="true" className="mb-4 size-5 text-muted-foreground" />
						<h3 className="font-semibold tracking-tight">{title}</h3>
						<p className="max-w-xs text-sm text-pretty text-muted-foreground">{text}</p>
					</li>
				))}
			</ul>

			<Gallery />

			<Band
				title="Running in three steps"
				text="It works in any project with React 19 and Tailwind CSS 4."
				link={{ label: "Follow the full guide", href: "/docs/installation" }}
			>
				<ol className="grid min-w-0 gap-8 lg:grid-cols-3">
					{steps.map(({ key, title }, index) => (
						<li key={key} className="grid min-w-0 grid-cols-1 content-start gap-3">
							<h3 className="flex items-center gap-2.5 text-sm font-medium">
								<span className="flex size-6 items-center justify-center rounded-full bg-card text-xs shadow-raised">{index + 1}</span>
								{title}
							</h3>
							<SnippetBlock snippet={loaderData[key]} />
						</li>
					))}
				</ol>
			</Band>

			<section className={cn("grid justify-items-center gap-6 py-20 text-center lg:py-28", gutter)}>
				<h2 className="max-w-2xl text-4xl font-medium tracking-[-0.055em] text-balance sm:text-5xl">
					Spend the time on the product
				</h2>
				<div className="flex flex-wrap justify-center gap-3">
					<Button variant="primary" render={<Link to="/docs/installation" prefetch="intent" />}>
						Get started
					</Button>
					<Button render={<Link to="/components" prefetch="intent" />}>Browse components</Button>
				</div>
			</section>
		</SiteFrame>
	);
}

function Band({
	id,
	title,
	text,
	link,
	children,
}: {
	id?: string;
	title: string;
	text: string;
	link?: { label: string; href: string };
	children: ReactNode;
}) {
	return (
		<section id={id} className={cn("grid min-w-0 scroll-mt-14 grid-cols-1 gap-8 border-b py-14 lg:py-20", gutter)}>
			<div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-4">
				<div className="grid gap-3">
					<h2 className="text-3xl font-medium tracking-[-0.05em] text-balance sm:text-4xl">{title}</h2>
					<p className="max-w-xl text-pretty text-muted-foreground">{text}</p>
				</div>
				{link ? (
					<Button render={<Link to={link.href} prefetch="intent" />}>
						{link.label}
						<ArrowRight aria-hidden="true" />
					</Button>
				) : null}
			</div>
			{children}
		</section>
	);
}
