import { writeFileSync } from "node:fs";
import { defineConfig } from "tsdown";
import { readReference } from "../../apps/docs/app/lib/reference";

export default defineConfig({
	entry: ["src/index.ts"],
	format: "esm",
	platform: "node",
	dts: false,
	outExtensions: () => ({ js: ".js" }),
	copy: [
		{ from: "../ui/src/components/*", to: "dist/source" },
		{ from: "../ui/src/*.css", to: "dist/source" },
		{ from: "../ui/package.json", to: "dist/source" },
	],
	onSuccess: () => writeFileSync("dist/reference.json", JSON.stringify(readReference())),
});
