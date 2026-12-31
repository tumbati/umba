import { index, layout, prefix, type RouteConfig, route } from "@react-router/dev/routes";

export default [
	index("routes/home.tsx"),
	layout("routes/shell.tsx", [
		layout("routes/boundary.tsx", [
			...prefix("docs", [
				index("routes/docs/introduction.tsx"),
				route("installation", "routes/docs/installation.tsx"),
				route("theming", "routes/docs/theming.tsx"),
				route("foundations", "routes/docs/foundations.tsx"),
				route("cli", "routes/docs/cli.tsx"),
				route("typeset", "routes/docs/typeset.tsx"),
				route("changelog", "routes/docs/changelog.tsx"),
			]),
			route("components", "routes/components.tsx"),
			route("components/:slug", "routes/component.tsx"),
			route("*", "routes/missing.tsx"),
		]),
	]),
] satisfies RouteConfig;
