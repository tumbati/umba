import { readFileSync } from "node:fs";
import { createRequire } from "node:module";
import path from "node:path";
import { render, renderHook, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it } from "vitest";
import { accents, neutrals, shades, ThemeControls, themeScript, useTheme } from "../src";

type Triple = [number, number, number];

const themes = readFileSync(path.resolve(import.meta.dirname, "../src/themes.css"), "utf8");
const tailwind = readFileSync(createRequire(import.meta.url).resolve("tailwindcss/theme.css"), "utf8");
const steps = shades.filter((shade) => shade !== "auto");
const families = [...new Set([...tailwind.matchAll(/--color-([a-z]+)-500:/g)].map(([, family = ""]) => family))];
const white: Triple = [1, 0, 0];
const black: Triple = [0, 0, 0];

function colourOf(family: string, step: string): Triple {
	const [, l, c, h] = tailwind.match(new RegExp(`--color-${family}-${step}: oklch\\(([\\d.]+)% ([\\d.]+) ([\\d.]+|none)\\)`)) ?? [];
	const angle = ((Number(h) || 0) * Math.PI) / 180;
	return [Number(l) / 100, Number(c) * Math.cos(angle), Number(c) * Math.sin(angle)];
}

function fromHex(hex: string): Triple {
	const [r = 0, g = 0, b = 0] = [1, 3, 5]
		.map((at) => Number.parseInt(hex.slice(at, at + 2), 16) / 255)
		.map((channel) => (channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4));
	const x = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b);
	const y = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b);
	const z = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);

	return [
		0.2104542553 * x + 0.793617785 * y - 0.0040720468 * z,
		1.9779984951 * x - 2.428592205 * y + 0.4505937099 * z,
		0.0259040371 * x + 0.7827717662 * y - 0.808675766 * z,
	];
}

function luminance([l, a, b]: Triple): number {
	const x = (l + 0.3963377774 * a + 0.2158037573 * b) ** 3;
	const y = (l - 0.1055613458 * a - 0.0638541728 * b) ** 3;
	const z = (l - 0.0894841775 * a - 1.291485548 * b) ** 3;
	const visible = (value: number) => Math.min(1, Math.max(0, value));

	return (
		0.2126 * visible(4.0767416621 * x - 3.3077115913 * y + 0.2309699292 * z) +
		0.7152 * visible(-1.2684380046 * x + 2.6097574011 * y - 0.3413193965 * z) +
		0.0722 * visible(-0.0041960863 * x - 0.7034186147 * y + 1.707614701 * z)
	);
}

function contrast(one: Triple, other: Triple): number {
	const [light = 0, dark = 0] = [luminance(one), luminance(other)].sort((a, b) => b - a);
	return (light + 0.05) / (dark + 0.05);
}

const mix = (one: Triple, other: Triple, share: number) => one.map((value, at) => value * share + (other[at] ?? 0) * (1 - share)) as Triple;

describe("the colour families", () => {
	it("include every Tailwind CSS family and shade", () => {
		expect(families.every((family) => (accents as readonly string[]).includes(family))).toBe(true);

		for (const family of families) {
			for (const step of steps) {
				expect(themes).toContain(`--tint-${step}: var(--color-${family}-${step});`);
			}
		}
	});

	it.each(families)("keep text readable on every shade of %s", (family) => {
		const threshold = Number(themes.match(/clamp\(0, \(([\d.]+) - l\)/)?.[1]);

		for (const step of steps) {
			const fill = colourOf(family, step);
			expect(contrast(fill, fill[0] < threshold ? white : black), step).toBeGreaterThanOrEqual(4.5);
		}
	});

	it("keep text readable on every shade of Tumbati green", () => {
		const block = themes.split('[data-accent="tumbati"] {')[1]?.split("}")[0] ?? "";
		const threshold = Number(themes.match(/clamp\(0, \(([\d.]+) - l\)/)?.[1]);

		for (const step of steps) {
			const fill = fromHex(block.match(new RegExp(`--tint-${step}: (#\\w{6})`))?.[1] ?? "");
			expect(contrast(fill, fill[0] < threshold ? white : black), step).toBeGreaterThanOrEqual(4.5);
		}
	});

	it.each(families)("keep %s readable as text, also on a selected row", (family) => {
		const block = themes.split(`[data-accent="${family}"] {`)[1]?.split("}")[0] ?? "";
		const share = Number(themes.match(/--selected-strong\) (\d+)%/)?.[1]) / 100;

		for (const [name, card] of [["light", white], ["dark", [0.19, 0, 0] as Triple]] as const) {
			const ink = colourOf(family, block.match(new RegExp(`--tint-${name}: var\\(--tint-(\\d+)\\)`))?.[1] ?? "");
			expect(contrast(ink, card), name).toBeGreaterThanOrEqual(4.5);
			expect(contrast(ink, mix(ink, card, share)), name).toBeGreaterThanOrEqual(4.5);
		}
	});

	it.each(neutrals.filter((name) => name !== "default"))("keep muted text readable with %s greys", (family) => {
		const grey = (step: string) => colourOf(family, step);
		expect(contrast(grey("600"), grey("100"))).toBeGreaterThanOrEqual(4.5);
		expect(contrast(grey("400"), grey("800"))).toBeGreaterThanOrEqual(4.5);
	});
});

describe("theme options", () => {
	const user = userEvent.setup();
	const page = document.documentElement;
	const runScript = () => new Function(themeScript)();

	beforeEach(() => {
		localStorage.clear();
		["accent", "shade", "neutral", "primary", "radius", "themeDefaults"].forEach((name) => delete page.dataset[name]);
	});

	it("change the page, and are restored on the next visit", async () => {
		render(<ThemeControls />);
		await user.click(screen.getByRole("radio", { name: "Violet" }));
		await user.click(screen.getByRole("radio", { name: "500" }));
		expect(page.dataset).toMatchObject({ accent: "violet", shade: "500" });

		delete page.dataset.accent;
		delete page.dataset.shade;
		runScript();
		expect(page.dataset).toMatchObject({ accent: "violet", shade: "500" });
	});

	it("return to the colour set by the project when they are reset", async () => {
		page.dataset.accent = "blue";
		localStorage.setItem("theme-options", JSON.stringify({ accent: "rose" }));
		runScript();
		expect(page.dataset.accent).toBe("rose");

		render(<ThemeControls />);
		await user.click(screen.getByRole("button", { name: "Reset theme" }));
		expect(page.dataset.accent).toBe("blue");
		expect(localStorage.getItem("theme-options")).toBeNull();
	});

	it("ignore saved values that are not known", () => {
		localStorage.setItem("theme-options", "not json");
		runScript();
		const { result } = renderHook(() => useTheme());
		expect(result.current.options.accent).toBe("tumbati");
	});
});
