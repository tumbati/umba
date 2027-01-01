import path from "node:path";
import { defineConfig } from "vitest/config";

const source = path.resolve(import.meta.dirname, "src");

export default defineConfig({
	resolve: {
		alias: [
			{ find: /^@tumbati\/umba-ui$/, replacement: path.join(source, "index.ts") },
			{ find: /^@tumbati\/umba-ui\/(.+)$/, replacement: path.join(source, "components/$1.tsx") },
		],
		dedupe: ["react", "react-dom"],
	},
	test: { environment: "jsdom", setupFiles: ["./test/setup.ts"] },
});
