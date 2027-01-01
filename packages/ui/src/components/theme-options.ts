export const accents = [
	"tumbati",
	"red",
	"orange",
	"amber",
	"yellow",
	"lime",
	"green",
	"emerald",
	"teal",
	"cyan",
	"sky",
	"blue",
	"indigo",
	"violet",
	"purple",
	"fuchsia",
	"pink",
	"rose",
	"slate",
	"gray",
	"zinc",
	"neutral",
	"stone",
	"mauve",
	"olive",
	"mist",
	"taupe",
] as const;

export const shades = ["auto", "50", "100", "200", "300", "400", "500", "600", "700", "800", "900", "950"] as const;

export const neutrals = ["default", "slate", "gray", "zinc", "neutral", "stone", "mauve", "olive", "mist", "taupe"] as const;

export const primaries = ["neutral", "accent"] as const;

export const radii = ["none", "small", "medium", "large", "full"] as const;

export interface ThemeOptions {
	/** The colour of selected items and focus. */
	accent: (typeof accents)[number];
	/** The shade of solid colour. The automatic shade is readable in both themes. */
	shade: (typeof shades)[number];
	/** The greys used by pages, panels, borders and text. */
	neutral: (typeof neutrals)[number];
	/** Primary buttons are black or white, or use the accent colour. */
	primary: (typeof primaries)[number];
	radius: (typeof radii)[number];
}

export const standardTheme: ThemeOptions = {
	accent: "tumbati",
	shade: "auto",
	neutral: "default",
	primary: "neutral",
	radius: "medium",
};

const choices: Record<keyof ThemeOptions, readonly string[]> = {
	accent: accents,
	shade: shades,
	neutral: neutrals,
	primary: primaries,
	radius: radii,
};

export const optionNames = Object.keys(standardTheme) as (keyof ThemeOptions)[];

export function knownOptions(source: unknown): Partial<ThemeOptions> {
	const given = Object(source) as Record<string, string>;
	return Object.fromEntries(optionNames.filter((name) => choices[name].includes(given[name] ?? "")).map((name) => [name, given[name]]));
}
