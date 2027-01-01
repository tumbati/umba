import type { MetaDescriptor } from "react-router";
import { type Page, textAddressOf } from "./pages";
import type { Screen } from "./screens";

export const siteName = "Umba";
export const siteAddress = (import.meta.env.VITE_SITE_URL ?? "").replace(/\/+$/, "");
export const repository = "tumbati/umba";
export const repositoryAddress = `https://github.com/${repository}`;

const publisher = { "@type": "Organization", name: "Tumbati", url: "https://github.com/tumbati" };

export const addressOf = (href: string) => `${siteAddress}${href}`;
const shareImageOf = (href: string) => addressOf(`/social${href === "/" ? "/home" : href}.png`);

const isPartOf = { "@type": "WebSite", name: siteName, ...(siteAddress && { url: addressOf("/") }) };

const structured = (data: Record<string, unknown>): MetaDescriptor => ({ "script:ld+json": { "@context": "https://schema.org", ...data } });

const hidden: MetaDescriptor = { name: "robots", content: "noindex" };

export const hiddenMeta = (title: string): MetaDescriptor[] => [{ title: `${title} | ${siteName}` }, hidden];

function sharedMeta(title: string, description: string, href: string, type: "website" | "article"): MetaDescriptor[] {
	return [
		{ title },
		{ name: "description", content: description },
		{ property: "og:site_name", content: siteName },
		{ property: "og:locale", content: "en_GB" },
		{ property: "og:type", content: type },
		{ property: "og:title", content: title },
		{ property: "og:description", content: description },
		{ name: "twitter:card", content: "summary_large_image" },
		{ name: "twitter:site", content: "@tumbatiHQ" },
		{ name: "twitter:title", content: title },
		{ name: "twitter:description", content: description },
		...(siteAddress
			? [
					{ tagName: "link" as const, rel: "canonical", href: addressOf(href) },
					{ property: "og:url", content: addressOf(href) },
					{ property: "og:image", content: shareImageOf(href) },
					{ property: "og:image:type", content: "image/png" },
					{ property: "og:image:width", content: "1200" },
					{ property: "og:image:height", content: "630" },
					{ property: "og:image:alt", content: title },
					{ name: "twitter:image", content: shareImageOf(href) },
					{ name: "twitter:image:alt", content: title },
				]
			: []),
	];
}

export const screenMeta = ({ slug, title, description }: Screen): MetaDescriptor[] => [
	...sharedMeta(`${title} page example | ${siteName}`, description, `/examples/${slug}`, "website"),
	hidden,
];

export function homeMeta(): MetaDescriptor[] {
	const description =
		"Umba is a set of accessible React components for Tailwind CSS. Copy one component into an existing project, or install them all, in any Tailwind CSS colour.";

	return [
		...sharedMeta("Umba | React components for Tailwind CSS", description, "/", "website"),
		structured({ ...isPartOf, description, inLanguage: "en-GB", publisher }),
		structured({
			"@type": "SoftwareSourceCode",
			name: siteName,
			description,
			codeRepository: repositoryAddress,
			programmingLanguage: "TypeScript",
			runtimePlatform: "React",
			license: "https://opensource.org/license/mit",
			author: publisher,
			...(siteAddress && { url: addressOf("/"), image: shareImageOf("/") }),
		}),
	];
}

const trailOf = ({ title, href }: Page) => [
	{ name: siteName, href: "/" },
	...(href.startsWith("/components/") ? [{ name: "Components", href: "/components" }] : []),
	...(href.startsWith("/docs/installation/") ? [{ name: "Installation", href: "/docs/installation" }] : []),
	{ name: title, href },
];

export function metaFor(page: Page): MetaDescriptor[] {
	const title = `${page.searchTitle ?? page.title} | ${siteName}`;
	const description = page.summary ?? page.description;

	return [
		...sharedMeta(title, description, page.href, "article"),
		{ tagName: "link", rel: "alternate", type: "text/markdown", href: textAddressOf(page.href) },
		structured({
			"@type": "TechArticle",
			headline: page.searchTitle ?? page.title,
			description,
			inLanguage: "en-GB",
			isPartOf,
			publisher,
			...(siteAddress && { url: addressOf(page.href), image: shareImageOf(page.href) }),
		}),
		...(siteAddress
			? [
					structured({
						"@type": "BreadcrumbList",
						itemListElement: trailOf(page).map(({ name, href }, index) => ({
							"@type": "ListItem",
							position: index + 1,
							name,
							item: addressOf(href),
						})),
					}),
				]
			: []),
	];
}
