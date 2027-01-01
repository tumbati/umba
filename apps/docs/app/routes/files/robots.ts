import { addressOf, siteAddress } from "~/lib/site";

export const loader = () =>
	new Response(["User-agent: *", "Allow: /", ...(siteAddress ? ["", `Sitemap: ${addressOf("/sitemap.xml")}`] : [])].join("\n") + "\n", {
		headers: { "Content-Type": "text/plain; charset=utf-8" },
	});
