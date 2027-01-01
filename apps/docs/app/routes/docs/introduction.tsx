import { Accordion, Typeset } from "@tumbati/umba-ui";
import { Blocks, Keyboard, Link2, MoonStar, PackageOpen, TextCursorInput } from "lucide-react";
import { DocsPage } from "~/docs-page";
import { dialog } from "~/examples/overlays";
import { componentsPage, guideAt } from "~/lib/pages";
import { metaFor } from "~/lib/site";
import { snippets } from "~/lib/source.server";
import { LinkGrid } from "~/link-grid";
import { SnippetBlock } from "~/snippet";
import type { Route } from "./+types/introduction";

const page = guideAt("/docs");

export const meta = () => metaFor(page);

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
      <Button type="submit" variant="primary">Add car</Button>
    </>
  }
>
  <Field label="Name" required>
    <Input name="name" required />
  </Field>
</Dialog>`,
		],
		link: ["tsx", `<Button render={<Link to="/cars" />}>Cars</Button>`],
	});

const ideas = [
	{ icon: Blocks, title: "Single-import components", text: "Titles, footers and options are passed as props to one component." },
	{ icon: Keyboard, title: "Keyboard support", text: "Base UI manages focus and keyboard interaction." },
	{ icon: TextCursorInput, title: "Native forms", text: "Form controls submit their values with a native form." },
	{ icon: MoonStar, title: "Light and dark themes", text: "Both themes are defined by the same set of variables." },
	{ icon: Link2, title: "Router independence", text: "Components that navigate accept a link element from any router." },
	{ icon: PackageOpen, title: "Copyable source", text: "The command line tool copies the source of a component that a project needs to change." },
];

const questions = [
	{
		value: "copy",
		title: "Should I install the package or copy the components?",
		content: "Install the package so that the project can receive updates. Copy a component only when the project needs to change its behaviour.",
	},
	{
		value: "frameworks",
		title: "Which frameworks are supported?",
		content: "Umba requires React 19 and Tailwind CSS 4. The installation guide covers Vite, Next.js and React Router.",
	},
	{
		value: "brand",
		title: "Can a project use its own colours?",
		content: "Yes. Colours, corners and fonts are CSS variables that a project can override in its own stylesheet.",
	},
	{
		value: "forms",
		title: "Is a form library required?",
		content: "No. Controls submit their values with a native form. They also accept a value and a change handler for use with a form library.",
	},
];

export default function Introduction({ loaderData }: Route.ComponentProps) {
	return (
		<DocsPage
			page={page}
			sections={[
				{
					id: "what-it-is",
					title: "Overview",
					body: (
						<Typeset className="max-w-2xl">
							<p>
								Umba is an open source design system by Tumbati. It provides React components that share one theme, so
								that every part of an application looks and behaves consistently.
							</p>
							<p>
								Each component is a single import. For example, <code>Dialog</code> accepts its trigger, title, content and
								buttons as props, and manages its own layout, focus and transitions.
							</p>
						</Typeset>
					),
				},
				{
					id: "ideas",
					title: "Design principles",
					body: (
						<ul className="grid gap-px overflow-hidden rounded-xl bg-border shadow-raised sm:grid-cols-2">
							{ideas.map(({ icon: Icon, title, text }) => (
								<li key={title} className="grid content-start gap-1.5 bg-background p-6">
									<Icon aria-hidden="true" className="mb-3 size-5 text-muted-foreground" />
									<h3 className="text-sm font-semibold tracking-tight">{title}</h3>
									<p className="text-sm text-pretty text-muted-foreground">{text}</p>
								</li>
							))}
						</ul>
					),
				},
				{
					id: "example",
					title: "Dialog example",
					description: "This dialog contains a trigger, a form and action buttons. It is displayed as a sheet on narrow screens.",
					body: (
						<div className="grid min-w-0 grid-cols-1 gap-4">
							<div className="flex min-h-36 items-center justify-center rounded-xl shadow-raised">
								<dialog.Default />
							</div>
							<SnippetBlock snippet={loaderData.dialog} title="add-car.tsx" />
						</div>
					),
				},
				{
					id: "links",
					title: "Router links",
					body: (
						<Typeset className="max-w-2xl">
							<p>
								Pass the link element from your router to the <code>render</code> prop.
							</p>
							<SnippetBlock snippet={loaderData.link} />
						</Typeset>
					),
				},
				{
					id: "questions",
					title: "Frequently asked questions",
					body: <Accordion className="max-w-2xl border-y" items={questions} />,
				},
				{
					id: "next",
					title: "Next steps",
					body: <LinkGrid links={[guideAt("/docs/installation"), componentsPage]} />,
				},
			]}
		/>
	);
}
