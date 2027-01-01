import { defineConfig } from "tsdown";

export default defineConfig({
	entry: ["src/index.ts", "src/components/*.tsx"],
	format: "esm",
	platform: "neutral",
	unbundle: true,
	dts: true,
	copy: ["src/styles.css", "src/themes.css"],
	outExtensions: () => ({ js: ".js", dts: ".d.ts" }),
});
