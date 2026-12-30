import { defineConfig } from "tsdown";

export default defineConfig({
	entry: ["src/index.ts"],
	format: "esm",
	platform: "node",
	dts: false,
	outExtensions: () => ({ js: ".js" }),
	copy: [
		{ from: "../ui/src/components/*", to: "dist/source" },
		{ from: "../ui/src/styles.css", to: "dist/source" },
	],
});
