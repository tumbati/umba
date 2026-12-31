import { Tabs, Typeset } from "@tumbati/umba-ui";
import { Link } from "react-router";
import { DocsPage } from "~/docs-page";
import { guideAt, metaFor } from "~/lib/pages";
import { snippets } from "~/lib/source.server";
import { PackageCommand, SnippetBlock } from "~/snippet";
import type { Route } from "./+types/installation";

const page = guideAt("/docs/installation");

export const meta = () => metaFor(page);

export const loader = () =>
	snippets({
		styles: [
			"css",
			`@import "tailwindcss";
@import "@tumbati/umba-ui/styles.css";
@import "@fontsource-variable/geist";
@import "@fontsource-variable/geist-mono";`,
		],
		vitePlugin: [
			"tsx",
			`import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

export default defineConfig({
  plugins: [react(), tailwindcss()],
});`,
		],
		viteHtml: [
			"html",
			`<head>
  <script>
    try {
      const theme = localStorage.getItem("theme");
      if (theme === "light" || theme === "dark") {
        document.documentElement.dataset.theme = theme;
      }
    } catch {}
  </script>
</head>`,
		],
		viteMain: [
			"tsx",
			`import { Toaster } from "@tumbati/umba-ui";
import { createRoot } from "react-dom/client";
import { App } from "./app";
import "./app.css";

createRoot(document.getElementById("root")!).render(
  <>
    <App />
    <Toaster />
  </>,
);`,
		],
		nextPostcss: ["tsx", `export default { plugins: { "@tailwindcss/postcss": {} } };`],
		nextLayout: [
			"tsx",
			`import { ThemeScript, Toaster } from "@tumbati/umba-ui";
import type { ReactNode } from "react";
import "./globals.css";

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <ThemeScript />
      </head>
      <body>
        {children}
        <Toaster />
      </body>
    </html>
  );
}`,
		],
		routerRoot: [
			"tsx",
			`import { ThemeScript, Toaster } from "@tumbati/umba-ui";
import type { ReactNode } from "react";
import { Links, Meta, Outlet, Scripts, ScrollRestoration } from "react-router";
import "./app.css";

export function Layout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <ThemeScript />
        <Meta />
        <Links />
      </head>
      <body>
        {children}
        <Toaster />
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
}

export default function Root() {
  return <Outlet />;
}`,
		],
		first: [
			"tsx",
			`import { Button, toast } from "@tumbati/umba-ui";

export function Welcome() {
  return (
    <Button variant="primary" onClick={() => toast.success("Umba is ready")}>
      Try it
    </Button>
  );
}`,
		],
		phone: ["tsx", `import { PhoneInput } from "@tumbati/umba-ui/phone-input";\nimport { CountrySelect } from "@tumbati/umba-ui/country-select";`],
	});

export default function Installation({ loaderData }: Route.ComponentProps) {
	return (
		<DocsPage
			page={page}
			sections={[
				{
					id: "requirements",
					title: "Before you start",
					body: (
						<Typeset className="max-w-2xl">
							<p>Umba needs two things in the project.</p>
							<ul>
								<li>
									<strong>React 19</strong>, with <code>react-dom</code>.
								</li>
								<li>
									<strong>Tailwind CSS 4</strong>, set up for your build tool.
								</li>
							</ul>
						</Typeset>
					),
				},
				{
					id: "package",
					title: "Install the package",
					description: "The second and third packages are the fonts. Leave them out if the project has its own.",
					body: (
						<PackageCommand kind="add">
							@tumbati/umba-ui @fontsource-variable/geist @fontsource-variable/geist-mono
						</PackageCommand>
					),
				},
				{
					id: "styles",
					title: "Add the theme",
					description: "Import it after Tailwind in the main stylesheet. Tailwind finds the classes the components use on its own.",
					body: <SnippetBlock snippet={loaderData.styles} title="app.css" />,
				},
				{
					id: "framework",
					title: "Set up the page",
					description: "Two small pieces go around the application. One restores the saved theme before the first paint, and the other shows toasts.",
					body: (
						<Tabs
							tabs={[
								{
									value: "vite",
									label: "Vite",
									content: (
										<Typeset size="sm">
											<p>Turn on Tailwind in the build.</p>
											<SnippetBlock snippet={loaderData.vitePlugin} title="vite.config.ts" />
											<p>
												The page is drawn in the browser, so the theme script goes straight into the HTML file instead of{" "}
												<code>ThemeScript</code>.
											</p>
											<SnippetBlock snippet={loaderData.viteHtml} title="index.html" />
											<SnippetBlock snippet={loaderData.viteMain} title="main.tsx" />
										</Typeset>
									),
								},
								{
									value: "next",
									label: "Next.js",
									content: (
										<Typeset size="sm">
											<p>
												Turn on Tailwind, then place the theme script in the head. <code>suppressHydrationWarning</code> is
												needed because the script sets the theme before React starts.
											</p>
											<SnippetBlock snippet={loaderData.nextPostcss} title="postcss.config.mjs" />
											<SnippetBlock snippet={loaderData.nextLayout} title="app/layout.tsx" />
										</Typeset>
									),
								},
								{
									value: "react-router",
									label: "React Router",
									content: (
										<Typeset size="sm">
											<p>This site is set up the same way.</p>
											<SnippetBlock snippet={loaderData.routerRoot} title="app/root.tsx" />
										</Typeset>
									),
								},
							]}
						/>
					),
				},
				{
					id: "first-component",
					title: "Use a component",
					description: "Press the button. A toast means the theme, the behaviour and the toaster are all in place.",
					body: <SnippetBlock snippet={loaderData.first} title="welcome.tsx" />,
				},
				{
					id: "optional",
					title: "Phone and country fields",
					description: "These two carry large data sets, so they have their own entry points and packages. Skip them if the project has no use for them.",
					body: (
						<div className="grid min-w-0 grid-cols-1 gap-4">
							<PackageCommand kind="add">@tumbati/countries-metadata libphonenumber-js</PackageCommand>
							<SnippetBlock snippet={loaderData.phone} />
						</div>
					),
				},
				{
					id: "trouble",
					title: "If something looks wrong",
					body: (
						<Typeset className="max-w-2xl">
							<dl>
								<dt>Components have no styles</dt>
								<dd>
									Check that the theme is imported after <code>tailwindcss</code>, and in the same stylesheet.
								</dd>
								<dt>The text is in the wrong font</dt>
								<dd>
									Import the font files, or point <code>--font-sans</code> at your own font. The <Link to="/docs/theming">theming guide</Link> shows how.
								</dd>
								<dt>The page flashes light before turning dark</dt>
								<dd>The theme script has to run in the head, before the body is drawn.</dd>
								<dt>Toasts never appear</dt>
								<dd>
									Place one <code>Toaster</code> near the root of the application.
								</dd>
							</dl>
						</Typeset>
					),
				},
			]}
		/>
	);
}
