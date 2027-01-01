import { themeScript } from "@tumbati/umba-ui";
import type { Code } from "./example-source";
import type { Page } from "./pages";

interface Step {
	title: string;
	code: Code;
}

export interface Framework extends Page {
	slug: string;
	create: string;
	created: string;
	tailwind: { packages: string; steps: Step[] };
	stylesheet: string;
	components: string;
	page: string;
	address: string;
	alias: string;
	theme: { text: string; steps: Step[] };
}

const buttonPage = (address: string, name: string) => `import { Button } from "${address}/button";

export default function ${name}() {
  return <Button variant="primary">Save changes</Button>;
}`;

export const exampleFor = ({ address, slug }: Framework) => buttonPage(address, slug === "vite" ? "App" : "Home");

const setup = (slug: string, title: string) => ({
	slug,
	title,
	href: `/docs/installation/${slug}`,
	description: `Add Umba to an existing ${title} project, or start a new one.`,
});

export const frameworks: Framework[] = [
	{
		...setup("vite", "Vite"),
		create: "create-vite@latest my-app --template react-ts",
		created: "The template does not include Tailwind CSS. The next step adds it.",
		tailwind: {
			packages: "tailwindcss @tailwindcss/vite",
			steps: [
				{
					title: "vite.config.ts",
					code: [
						"tsx",
						`import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

export default defineConfig({
  plugins: [react(), tailwindcss()],
});`,
					],
				},
				{ title: "src/index.css", code: ["css", `@import "tailwindcss";`] },
			],
		},
		stylesheet: "src/index.css",
		components: "src/components/ui",
		page: "src/App.tsx",
		address: "./components/ui",
		alias: "No import alias is needed. If the project defines one, such as @ for the src folder, use it instead.",
		theme: {
			text: "Vite renders the application in the browser, so place the script directly in the HTML file.",
			steps: [
				{ title: "index.html", code: ["html", `<head>\n  <script>${themeScript}</script>\n</head>`] },
				{
					title: "src/main.tsx",
					code: [
						"tsx",
						`import { createRoot } from "react-dom/client";
import App from "./App";
import { Toaster } from "./components/ui/toast";
import "./index.css";

createRoot(document.getElementById("root")!).render(
  <>
    <App />
    <Toaster />
  </>,
);`,
					],
				},
			],
		},
	},
	{
		...setup("next", "Next.js"),
		create: "create-next-app@latest my-app --yes",
		created: "The recommended settings include Tailwind CSS, the app folder and the @ import alias.",
		tailwind: {
			packages: "tailwindcss @tailwindcss/postcss postcss",
			steps: [
				{ title: "postcss.config.mjs", code: ["tsx", `export default { plugins: { "@tailwindcss/postcss": {} } };`] },
				{ title: "app/globals.css", code: ["css", `@import "tailwindcss";`] },
			],
		},
		stylesheet: "app/globals.css",
		components: "components/ui",
		page: "app/page.tsx",
		address: "@/components/ui",
		alias: "New Next.js projects define the @ alias. In a project without it, use a relative path such as ../components/ui/button.",
		theme: {
			text: "Place the script in the head of the root layout. The suppressHydrationWarning attribute is required because the script sets the theme before React loads.",
			steps: [
				{
					title: "app/layout.tsx",
					code: [
						"tsx",
						`import type { ReactNode } from "react";
import { ThemeScript } from "@/components/ui/theme";
import { Toaster } from "@/components/ui/toast";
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
				},
			],
		},
	},
	{
		...setup("react-router", "React Router"),
		create: "create-react-router@latest my-app",
		created: "The template includes Tailwind CSS and the ~ import alias.",
		tailwind: {
			packages: "tailwindcss @tailwindcss/vite",
			steps: [
				{
					title: "vite.config.ts",
					code: [
						"tsx",
						`import { reactRouter } from "@react-router/dev/vite";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "vite";

export default defineConfig({
  plugins: [tailwindcss(), reactRouter()],
});`,
					],
				},
				{ title: "app/app.css", code: ["css", `@import "tailwindcss";`] },
			],
		},
		stylesheet: "app/app.css",
		components: "app/components/ui",
		page: "app/routes/home.tsx",
		address: "~/components/ui",
		alias: "New React Router projects define the ~ alias for the app folder. In a project without it, use a relative path.",
		theme: {
			text: "Place the script in the head of the root layout. The suppressHydrationWarning attribute is required because the script sets the theme before React loads.",
			steps: [
				{
					title: "app/root.tsx",
					code: [
						"tsx",
						`import type { ReactNode } from "react";
import { Links, Meta, Outlet, Scripts, ScrollRestoration } from "react-router";
import { ThemeScript } from "~/components/ui/theme";
import { Toaster } from "~/components/ui/toast";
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
				},
			],
		},
	},
];
