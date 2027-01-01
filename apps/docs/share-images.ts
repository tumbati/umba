import { mkdir, readdir, readFile, writeFile } from "node:fs/promises";
import { createRequire } from "node:module";
import path from "node:path";
import { Resvg } from "@resvg/resvg-js";
import { createElement, type CSSProperties, type ReactNode } from "react";
import satori from "satori";
import { siteAddress, siteName } from "./app/lib/site";

const width = 1200;
const height = 630;
const light = "#ededed";
const muted = "#a1a1a1";
const line = "#262626";
const markSize = 320;
const markTop = 155;
const markRight = 90;

const box = (style: CSSProperties, ...children: ReactNode[]) => createElement("div", { style: { display: "flex", ...style } }, ...children);
const rule = (style: CSSProperties) => box({ position: "absolute", backgroundColor: line, ...style });

const mark = (size: number, style: CSSProperties = {}) =>
	createElement(
		"svg",
		{ width: size, height: size, viewBox: "0 0 18 18", style },
		createElement("path", { fill: light, d: "M0 0h6.5v9a2.5 2.5 0 0 0 5 0H18a9 9 0 0 1-18 0z" }),
		createElement("path", { fill: "#42c26a", d: "M11.5 0H18v6.5h-6.5z" }),
	);

const card = (title: string, description: string) =>
	box(
		{
			position: "relative",
			flexDirection: "column",
			justifyContent: "space-between",
			boxSizing: "border-box",
			width,
			height,
			padding: "64px 80px",
			fontFamily: "Geist",
			color: light,
			backgroundColor: "#000000",
		},
		rule({ left: 0, top: markTop, width, height: 1 }),
		rule({ left: width - markRight - markSize, top: markTop + markSize, width: markRight + markSize, height: 1 }),
		rule({ left: width - markRight - markSize, top: 0, width: 1, height }),
		rule({ left: width - markRight, top: 0, width: 1, height }),
		mark(markSize, { position: "absolute", top: markTop, right: markRight }),
		box({ alignItems: "center", gap: 18, fontSize: 46, fontWeight: 600, letterSpacing: -2 }, mark(46), siteName),
		box(
			{ flexDirection: "column", gap: 24, width: 660 },
			box({ fontSize: title.length > 30 ? 58 : 72, fontWeight: 600, lineHeight: 1.08, letterSpacing: -2.5, textWrap: "balance" }, title),
			box({ fontSize: 26, lineHeight: 1.4, color: muted }, description),
			box({ fontSize: 26 }, new URL(siteAddress).host),
		),
	);

const decode = (text: string) => text.replaceAll("&#x27;", "'").replaceAll("&quot;", '"').replaceAll("&lt;", "<").replaceAll("&gt;", ">").replaceAll("&amp;", "&");
const tagIn = (html: string, name: string) => decode(html.match(new RegExp(`<meta property="${name}" content="([^"]*)"`))?.[1] ?? "");

export async function drawShareImages(folder: string) {
	const fontFile = createRequire(import.meta.url).resolve("@fontsource/geist/package.json");
	const fonts = await Promise.all(
		([400, 600] as const).map(async (weight) => ({
			name: "Geist",
			weight,
			data: await readFile(path.join(path.dirname(fontFile), "files", `geist-latin-${weight}-normal.woff`)),
		})),
	);
	const files = await readdir(folder, { recursive: true });

	for (const file of files.filter((name) => path.basename(name) === "index.html")) {
		const html = await readFile(path.join(folder, file), "utf8");
		const image = tagIn(html, "og:image");

		if (image) {
			const title = tagIn(html, "og:title").split(" | ").find((part) => part !== siteName) ?? siteName;
			const drawing = await satori(card(title, tagIn(html, "og:description")), { width, height, fonts });
			const target = path.join(folder, new URL(image).pathname);
			await mkdir(path.dirname(target), { recursive: true });
			await writeFile(target, new Resvg(drawing, { font: { loadSystemFonts: false } }).render().asPng());
		}
	}
}
