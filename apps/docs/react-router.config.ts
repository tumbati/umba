import type { Config } from "@react-router/dev/config";
import { pages } from "./app/lib/pages";
import { siteAddress } from "./app/lib/site";
import { screens } from "./app/lib/screens";

const files = ["/robots.txt", "/llms.txt", "/site.webmanifest"];

export default {
	ssr: false,
	prerender: ["/", ...pages.map(({ href }) => href), ...screens.map(({ slug }) => `/examples/${slug}`), ...files, ...(siteAddress ? ["/sitemap.xml"] : [])],
} satisfies Config;
