import { Accordion, Typeset } from "@tumbati/umba-ui";
import { Blocks, Keyboard, Link2, MoonStar, PackageOpen, TextCursorInput } from "lucide-react";
import { DocsPage } from "~/docs-page";
import { dialog } from "~/examples/overlays";
import { componentsPage, guideAt, metaFor } from "~/lib/pages";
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
  description="Copy the details from the dealer's page."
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
	{ icon: Blocks, title: "One import does the job", text: "Pass a title, a footer or a list of options. There are no parts to assemble." },
	{ icon: Keyboard, title: "Works from the keyboard", text: "Focus, Escape and arrow keys behave as people expect, because Base UI handles them." },
	{ icon: TextCursorInput, title: "Forms stay forms", text: "Every control posts its value in a native form, with or without a form library." },
	{ icon: MoonStar, title: "Light and dark together", text: "One theme holds both. Components never carry their own dark styles." },
	{ icon: Link2, title: "Any router", text: "Components that navigate take the link you give them, so none of them depends on a router." },
	{ icon: PackageOpen, title: "Yours when you need it", text: "Install the package, and copy a component's source only when it has to change." },
];

const questions = [
	{
		value: "copy",
		title: "Should I install the package or copy the components?",
		content: "Install the package. Updates then arrive with a version number. Copy a component only when a project has to change how it works, and keep using the package for the rest.",
	},
	{
		value: "frameworks",
		title: "Which frameworks does it work with?",
		content: "Any that run React 19 and Tailwind CSS 4, such as Vite, Next.js and React Router. Components with behaviour are already marked for the client.",
	},
	{
		value: "brand",
		title: "Can another project use its own colours?",
		content: "Yes. Every colour, corner and font is a variable, so a project changes them in its own stylesheet without touching a component.",
	},
	{
		value: "forms",
		title: "Do I need a form library?",
		content: "No. Controls post their values in a native form, and they also accept a value and a change handler when a library needs to hold the state.",
	},
];

export default function Introduction({ loaderData }: Route.ComponentProps) {
	return (
		<DocsPage
			page={page}
			sections={[
				{
					id: "what-it-is",
					title: "What it is",
					body: (
						<Typeset className="max-w-2xl">
							<p>
								Umba is the Tumbati design system. It is a set of React components that share one theme, so every Tumbati
								product looks and behaves the same way.
							</p>
							<p>
								Many libraries give you small parts and leave the assembly to you. A dialog becomes ten imports, and each
								team assembles them a little differently. In Umba a dialog is one <code>Dialog</code>, a menu is one{" "}
								<code>Menu</code> and a table is one <code>DataTable</code>. You describe what goes in, and the component
								takes care of the layout, focus, motion and small screens.
							</p>
						</Typeset>
					),
				},
				{
					id: "ideas",
					title: "The ideas behind it",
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
					title: "A whole dialog",
					description: "The trigger, the form, the buttons and the way it closes are all in one element. On a phone it becomes a sheet.",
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
					title: "Links",
					body: (
						<Typeset className="max-w-2xl">
							<p>
								Components never import a router. Where one can navigate, give it your own link through <code>render</code>.
							</p>
							<SnippetBlock snippet={loaderData.link} />
						</Typeset>
					),
				},
				{
					id: "questions",
					title: "Common questions",
					body: <Accordion className="max-w-2xl border-y" items={questions} />,
				},
				{
					id: "next",
					title: "Where to go next",
					body: <LinkGrid links={[guideAt("/docs/installation"), componentsPage]} />,
				},
			]}
		/>
	);
}
