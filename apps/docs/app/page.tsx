import { Button, CodeBlock } from "@tumbati/tola-ui";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { highlight } from "~/lib/source";
import { Showcase } from "./showcase";

const install = "pnpm add @tumbati/tola-ui";
const styles = `@import "tailwindcss";
@import "@tumbati/tola-ui/styles.css";`;
const usage = `<Dialog
  trigger={<Button variant="primary">Add a car</Button>}
  title="Add a car"
  footer={<Button type="submit" variant="primary">Save</Button>}
>
  <Field label="Name">
    <Input name="name" />
  </Field>
</Dialog>`;

export default async function Home() {
	const steps = [
		{ title: "Install the package", code: install, lang: "bash" },
		{ title: "Add the theme to the main stylesheet", code: styles, lang: "css" },
		{ title: "Use a component", code: usage, lang: "tsx" },
	];

	return (
		<div className="grid min-w-0 grid-cols-1 gap-14">
			<header className="grid justify-items-start gap-4 pt-4 sm:pt-10">
				<h1 className="max-w-2xl text-4xl font-semibold tracking-[-0.045em] text-balance sm:text-5xl">
					One interface for everything Tumbati builds
				</h1>
				<p className="max-w-xl text-base text-pretty text-muted-foreground">
					Tola is a set of React components that share one theme. Each does a whole job in a single import, works from the
					keyboard and follows light and dark on its own.
				</p>
				<Button variant="primary" render={<Link href="/components/button" />}>
					Browse components
					<ArrowRight aria-hidden="true" />
				</Button>
			</header>
			<Showcase />
			<section className="grid min-w-0 grid-cols-1 gap-6">
				<h2 className="text-xl font-semibold tracking-[-0.03em]">Setup</h2>
				{await Promise.all(
					steps.map(async ({ title, code, lang }) => (
						<div key={title} className="grid min-w-0 grid-cols-1 gap-2.5">
							<h3 className="text-sm font-medium">{title}</h3>
							<CodeBlock code={code}>
								<code dangerouslySetInnerHTML={{ __html: await highlight(code, lang) }} />
							</CodeBlock>
						</div>
					)),
				)}
			</section>
		</div>
	);
}
