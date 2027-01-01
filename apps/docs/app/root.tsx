import "leaflet/dist/leaflet.css";
import "./app.css";

import { ThemeScript, Toaster } from "@tumbati/umba-ui";
import geist from "@fontsource-variable/geist/files/geist-latin-wght-normal.woff2?url";
import type { ReactNode } from "react";
import { Links, Meta, Outlet, Scripts, ScrollRestoration } from "react-router";
import type { Route } from "./+types/root";
import { releases } from "./lib/releases.server";
import { siteName } from "./lib/site";
import { readStars } from "./lib/stars.server";

export const loader = async () => ({ stars: await readStars(), version: releases[0]?.version });

export const links: Route.LinksFunction = () => [
	{ rel: "preload", href: geist, as: "font", type: "font/woff2", crossOrigin: "anonymous" },
	{ rel: "icon", href: "/favicon.ico", sizes: "32x32" },
	{ rel: "icon", href: "/favicon.svg", type: "image/svg+xml" },
	{ rel: "apple-touch-icon", href: "/apple-touch-icon.png" },
	{ rel: "manifest", href: "/site.webmanifest" },
];

export const meta = () => [{ title: siteName }];

export function Layout({ children }: { children: ReactNode }) {
	return (
		<html lang="en-GB" suppressHydrationWarning>
			<head>
				<meta charSet="utf-8" />
				<meta name="viewport" content="width=device-width, initial-scale=1" />
				<meta name="theme-color" media="(prefers-color-scheme: light)" content="#fafafa" />
				<meta name="theme-color" media="(prefers-color-scheme: dark)" content="#000000" />
				<ThemeScript />
				<Meta />
				<Links />
			</head>
			<body>
				{children}
				<Toaster />
				<ScrollRestoration />
				<Scripts />
			</body>
		</html>
	);
}

export default function Root() {
	return <Outlet />;
}

export function HydrateFallback() {
	return <meta name="robots" content="noindex" />;
}
