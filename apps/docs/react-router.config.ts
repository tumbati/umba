import type { Config } from "@react-router/dev/config";
import { pages, screenPaths } from "./app/lib/pages";

export default {
	ssr: false,
	prerender: ["/", ...pages.map(({ href }) => href), ...screenPaths],
} satisfies Config;
