import { pages } from "~/lib/pages";
import { addressOf } from "~/lib/site";

export const loader = () =>
	new Response(
		[
			'<?xml version="1.0" encoding="UTF-8"?>',
			'<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
			...["/", ...pages.map(({ href }) => href)].map((href) => `\t<url><loc>${addressOf(href)}</loc></url>`),
			"</urlset>\n",
		].join("\n"),
		{ headers: { "Content-Type": "application/xml; charset=utf-8" } },
	);
