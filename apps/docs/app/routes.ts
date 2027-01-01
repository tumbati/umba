import { index, layout, prefix, type RouteConfig, route } from "@react-router/dev/routes";
import { siteAddress } from "./lib/site";

export default [
	index("routes/home.tsx"),
	route("robots.txt", "routes/files/robots.ts"),
	...(siteAddress ? [route("sitemap.xml", "routes/files/sitemap.ts")] : []),
	route("llms.txt", "routes/files/llms.ts"),
	route("site.webmanifest", "routes/files/manifest.ts"),
	layout("routes/boundary.tsx", { id: "screen" }, [route("examples/:slug", "routes/screen.tsx")]),
	layout("routes/shell.tsx", [
		layout("routes/boundary.tsx", [
			...prefix("docs", [
				index("routes/docs/introduction.tsx"),
				route("installation", "routes/docs/installation.tsx"),
				route("installation/manual", "routes/docs/manual.tsx"),
				route("installation/:framework", "routes/docs/setup.tsx"),
				route("theming", "routes/docs/theming.tsx"),
				route("foundations", "routes/docs/foundations.tsx"),
				route("cli", "routes/docs/cli.tsx"),
				route("ai", "routes/docs/ai.tsx"),
				route("typeset", "routes/docs/typeset.tsx"),
				route("changelog", "routes/docs/changelog.tsx"),
			]),
			route("examples", "routes/examples.tsx"),
			route("components", "routes/components.tsx"),
			route("components/:slug", "routes/component.tsx"),
			route("*", "routes/missing.tsx"),
		]),
	]),
] satisfies RouteConfig;
