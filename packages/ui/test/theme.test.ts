import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";

const source = path.resolve(import.meta.dirname, "../src");
const css = readFileSync(path.join(source, "styles.css"), "utf8");
const components = readdirSync(path.join(source, "components")).map((file) => ({
	file,
	text: readFileSync(path.join(source, "components", file), "utf8"),
}));

function colour(name: string, theme: "light" | "dark"): string {
	const value = css.match(new RegExp(`--${name}: ([^;]+);`))?.[1] ?? "";
	const pair = value.match(/light-dark\((#\w+), (#\w+)\)/);
	const reference = value.match(/^var\(--([\w-]+)\)$/)?.[1];

	return reference ? colour(reference, theme) : ((theme === "light" ? pair?.[1] : pair?.[2]) ?? value);
}

function luminance(hex: string): number {
	const [r = 0, g = 0, b = 0] = [1, 3, 5]
		.map((at) => Number.parseInt(hex.slice(at, at + 2), 16) / 255)
		.map((channel) => (channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4));

	return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function contrast(a: string, b: string): number {
	const [light = 0, dark = 0] = [luminance(a), luminance(b)].sort((x, y) => y - x);
	return (light + 0.05) / (dark + 0.05);
}

const text = [
	["foreground", "background"],
	["foreground", "surface"],
	["foreground", "popover"],
	["foreground", "accent"],
	["muted-foreground", "background"],
	["muted-foreground", "surface"],
	["muted-foreground", "card"],
	["muted-foreground", "muted"],
	["primary-foreground", "primary"],
	["primary-foreground", "primary-hover"],
	["selected-foreground", "selected"],
	["selected-strong", "card"],
	["selected-strong", "selected-muted"],
	["success", "success-muted"],
	["success", "card"],
	["warning", "warning-muted"],
	["warning", "card"],
	["destructive", "destructive-muted"],
	["destructive", "card"],
	["destructive", "surface"],
	["destructive-foreground", "destructive-solid"],
	["info", "info-muted"],
	["info", "card"],
	["surface-foreground", "muted"],
] as const;

describe.each(["light", "dark"] as const)("the %s theme", (theme) => {
	it.each(text)("keeps %s readable on %s", (ink, ground) => {
		expect(contrast(colour(ink, theme), colour(ground, theme))).toBeGreaterThanOrEqual(4.5);
	});

	it.each(["background", "card", "surface"])("keeps the focus outline visible on %s", (ground) => {
		expect(contrast(colour("ring", theme), colour(ground, theme))).toBeGreaterThanOrEqual(3);
	});

	it.each([1, 2, 3, 4, 5, 6])("keeps chart colour %i visible on a card", (index) => {
		expect(contrast(colour(`chart-${index}`, theme), colour("card", theme))).toBeGreaterThanOrEqual(3);
	});
});

describe("the stylesheet", () => {
	it("defines the colours again wherever a theme is fixed, so a section can differ from its page", () => {
		expect(css).toMatch(/:root,\n\.light,\n\.dark,\n\[data-theme\] \{\s+--background:/);
	});
});

describe("components", () => {
	it.each(components)("$file takes its colours from the theme", ({ text }) => {
		expect(text).not.toMatch(/#[0-9a-f]{3,8}\b|\bdark:|(?:bg|text|border|ring)-(?:gray|neutral|zinc|red|green|blue)-\d/i);
	});
});
