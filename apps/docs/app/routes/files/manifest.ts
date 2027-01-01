import { siteName } from "~/lib/site";

const icon = (src: string, size: number, purpose: "any" | "maskable") => ({ src, sizes: `${size}x${size}`, type: "image/png", purpose });

export const loader = () =>
	new Response(
		JSON.stringify({
			name: siteName,
			short_name: siteName,
			description: "React components for Tailwind CSS.",
			start_url: "/",
			display: "minimal-ui",
			background_color: "#0a0a0a",
			theme_color: "#0a0a0a",
			icons: [icon("/icon-192.png", 192, "any"), icon("/icon-512.png", 512, "any"), icon("/icon-maskable-512.png", 512, "maskable")],
		}),
		{ headers: { "Content-Type": "application/manifest+json" } },
	);
