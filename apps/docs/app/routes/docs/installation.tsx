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
    <Button variant="primary" onClick={() => toast.success("Umba is installed")}>
      Show message
    </Button>
  );
}`,
		],
		qr: ["tsx", `import { QrCode } from "@tumbati/umba-ui/qr-code";\nimport { QrScanner } from "@tumbati/umba-ui/qr-scanner";`],
		map: ["tsx", `import "leaflet/dist/leaflet.css";\nimport { MapView } from "@tumbati/umba-ui/map-view";`],
		phone: ["tsx", `import { PhoneInput } from "@tumbati/umba-ui/phone-input";\nimport { CountrySelect } from "@tumbati/umba-ui/country-select";`],
	});

export default function Installation({ loaderData }: Route.ComponentProps) {
	return (
		<DocsPage
			page={page}
			sections={[
				{
					id: "requirements",
					title: "Requirements",
					body: (
						<Typeset className="max-w-2xl">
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
					description: "The Geist font packages are optional if the project uses its own fonts.",
					body: (
						<PackageCommand kind="add">
							@tumbati/umba-ui @fontsource-variable/geist @fontsource-variable/geist-mono
						</PackageCommand>
					),
				},
				{
					id: "styles",
					title: "Import the theme",
					description: "Import the theme after Tailwind CSS in the main stylesheet.",
					body: <SnippetBlock snippet={loaderData.styles} title="app.css" />,
				},
				{
					id: "framework",
					title: "Configure the framework",
					description: "Add the theme script, which restores the saved theme before the first paint, and the Toaster component, which displays toast messages.",
					body: (
						<Tabs
							tabs={[
								{
									value: "vite",
									label: "Vite",
									content: (
										<Typeset size="sm">
											<p>Add the Tailwind CSS plugin to the Vite configuration.</p>
											<SnippetBlock snippet={loaderData.vitePlugin} title="vite.config.ts" />
											<p>
												Place the theme script directly in the HTML file, because the application is rendered in the browser.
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
												Add the Tailwind CSS plugin, then place the theme script in the head. <code>suppressHydrationWarning</code> is
												required because the script sets the theme before React hydrates the page.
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
											<p>Place the theme script and the toaster in the root layout.</p>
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
					description: "Select the button to confirm that the theme and the toaster are working.",
					body: <SnippetBlock snippet={loaderData.first} title="welcome.tsx" />,
				},
				{
					id: "optional",
					title: "Components with additional packages",
					description: "These components depend on other packages, so they have separate entry points. Install only the packages that the project needs.",
					body: (
						<div className="grid min-w-0 grid-cols-1 gap-4">
							<PackageCommand kind="add">@tumbati/countries-metadata libphonenumber-js</PackageCommand>
							<SnippetBlock snippet={loaderData.phone} title="Phone and country fields" />
							<PackageCommand kind="add">uqr jsqr</PackageCommand>
							<SnippetBlock snippet={loaderData.qr} title="QR codes" />
							<PackageCommand kind="add">leaflet</PackageCommand>
							<SnippetBlock snippet={loaderData.map} title="Maps" />
						</div>
					),
				},
				{
					id: "trouble",
					title: "Troubleshooting",
					body: (
						<Typeset className="max-w-2xl">
							<dl>
								<dt>Components have no styles</dt>
								<dd>
									Import the theme after <code>tailwindcss</code> in the same stylesheet.
								</dd>
								<dt>The wrong font is displayed</dt>
								<dd>
									Import the font files, or set <code>--font-sans</code> to another font as shown in the <Link to="/docs/theming">theming guide</Link>.
								</dd>
								<dt>The light theme appears briefly before the dark theme</dt>
								<dd>Place the theme script in the document head.</dd>
								<dt>Toast messages do not appear</dt>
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
