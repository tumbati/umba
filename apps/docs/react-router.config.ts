import { copyFile } from "node:fs/promises";
import path from "node:path";
import type { Config } from "@react-router/dev/config";
import { pages } from "./app/lib/pages";
import { siteAddress } from "./app/lib/site";
import { screens } from "./app/lib/screens";
import { drawShareImages } from "./share-images";
import { writeTextPages } from "./text-pages";

const files = ["/robots.txt", "/llms.txt", "/site.webmanifest"];

export default {
	ssr: false,
	async buildEnd({ reactRouterConfig }) {
		const folder = path.join(reactRouterConfig.buildDirectory, "client");
		await copyFile(path.join(folder, "__spa-fallback.html"), path.join(folder, "404.html"));

		await writeTextPages(folder);

		if (siteAddress) {
			await drawShareImages(folder);
		}
	},
	prerender: ["/", ...pages.map(({ href }) => href), ...screens.map(({ slug }) => `/examples/${slug}`), ...files, ...(siteAddress ? ["/sitemap.xml"] : [])],
} satisfies Config;
