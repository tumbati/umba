import { accents, Badge, Button, CopyField, cn } from "@tumbati/umba-ui";
import { ArrowRight, Contrast, Database, Hand, Keyboard, Link2, TextCursorInput } from "lucide-react";
import type { ReactNode } from "react";
import { Link } from "react-router";
import { dialog } from "~/examples/overlays";
import { Dashboard } from "~/landing/dashboard";
import { Gallery } from "~/landing/gallery";
import { SiteFrame } from "~/landing/site-frame";
import { Wall } from "~/landing/wall";
import { entries } from "~/lib/catalog";
import { screens } from "~/lib/screens";
import { homeMeta } from "~/lib/site";
import { snippets } from "~/lib/source.server";
import { LogoDrawing } from "~/logo";
import { gutter } from "~/page";
import { SnippetBlock } from "~/snippet";
import { ThemeStudio } from "~/theme-studio";
import type { Route } from "./+types/home";

const install = "pnpm add @tumbati/umba-ui";

export const meta = homeMeta;

export const loader = () =>
	snippets({
		dialog: [
			"tsx",
			`<Dialog
  trigger={<Button variant="primary">Add a car</Button>}
  title="Add a car"
  description="Enter the details of the car."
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
		use: ["tsx", `import { Button } from "@tumbati/umba-ui";\n\n<Button variant="primary">Save changes</Button>`],
	});

const facts = [
	{ figure: String(entries.length), text: "component pages with code and props" },
	{ figure: String(screens.length), text: "example pages with source code" },
	{ figure: String(accents.length - 1), text: "Tailwind CSS colours, each with 11 shades" },
	{ figure: "4.5:1", text: "minimum text contrast, checked by automated tests" },
];

const details = [
	{ icon: Keyboard, title: "Keyboard support", text: "Controls can be operated from the keyboard, with a visible focus indicator." },
	{ icon: TextCursorInput, title: "Native form submission", text: "Selects, date pickers and file uploads submit their values with a native form." },
	{ icon: Database, title: "Server-side data", text: "Tables support server-side sorting and pagination, and comboboxes support server-side search." },
	{ icon: Link2, title: "Router independence", text: "Buttons, tabs and table rows accept link elements from any router." },
	{ icon: Hand, title: "Touch screens", text: "Controls are larger on touch screens, and dialogs are displayed as sheets on phones." },
	{ icon: Contrast, title: "Accessible presentation", text: "Animations respect the reduced motion setting, and statuses include a text label." },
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
						className="inline-flex items-center gap-2 rounded-full bg-card py-1 pr-3 pl-1 text-ui shadow-raised transition-colors hover:bg-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
					>
						<Badge tone="brand">New</Badge>
						New components and example pages
						<ArrowRight aria-hidden="true" className="size-3.5 text-muted-foreground" />
					</Link>
					<h1 className="text-5xl leading-[1.02] font-medium tracking-[-0.06em] text-balance sm:text-6xl xl:text-7xl">
						React components for Tailwind CSS
					</h1>
					<p className="max-w-lg text-lg text-pretty text-muted-foreground">
						Umba is an open source design system. Copy a single component into an existing project, or install them all, and use any Tailwind CSS colour.
					</p>
					<div className="flex w-full flex-wrap items-center gap-3">
						<Button variant="primary" render={<Link to="/docs/installation" prefetch="intent" />}>
							Get started
							<ArrowRight aria-hidden="true" />
						</Button>
						<Button render={<Link to="/components" prefetch="intent" />}>View components</Button>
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
				title="Interactive examples"
				text="These panels are built with Umba components."
			>
				<Wall />
			</Band>

			<Band
				title="Dialog component"
				text="The trigger, title, fields and buttons are passed as props. The component manages layout, focus and dismissal."
				link={{ label: "Read the introduction", href: "/docs" }}
			>
				<div className="grid min-w-0 overflow-hidden rounded-xl shadow-raised lg:grid-cols-2">
					<SnippetBlock snippet={loaderData.dialog} className="rounded-none shadow-none" />
					<div className="flex min-h-56 items-center justify-center max-lg:border-t lg:border-l">
						<dialog.Default />
					</div>
				</div>
			</Band>

			<Band
				title="Theme editor"
				text="Choose a colour, shade, greys and corner size. The whole site changes, and the attributes can be copied into a project."
				link={{ label: "Read the theming guide", href: "/docs/theming" }}
			>
				<ThemeStudio />
			</Band>

			<Band
				title="Data and charts"
				text="Key figures, charts and a table with sorting, search, filters and row selection."
				link={{ label: "View the data table", href: "/components/data-table" }}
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
				title="Installation"
				text="Umba requires React 19 and Tailwind CSS 4."
				link={{ label: "Read the installation guide", href: "/docs/installation" }}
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
					Start using Umba
				</h2>
				<div className="flex flex-wrap justify-center gap-3">
					<Button variant="primary" render={<Link to="/docs/installation" prefetch="intent" />}>
						Read the installation guide
					</Button>
					<Button render={<Link to="/components" prefetch="intent" />}>View components</Button>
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
