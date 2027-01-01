"use client";

import { Monitor, Moon, Sun } from "lucide-react";
import { useCallback, useMemo, useSyncExternalStore } from "react";
import type { Option } from "./option";
import { SegmentedControl } from "./segmented-control";
import { knownOptions, optionNames, standardTheme, type ThemeOptions } from "./theme-options";

export { accents, neutrals, primaries, radii, shades, type ThemeOptions } from "./theme-options";

export type Theme = "system" | "light" | "dark";

const storageKey = "theme";
const optionsKey = "theme-options";
const changeEvent = "umba-theme";

function isTheme(value: unknown): value is Theme {
	return value === "system" || value === "light" || value === "dark";
}

function read(): Theme {
	try {
		const saved = localStorage.getItem(storageKey);
		return isTheme(saved) ? saved : "system";
	} catch {
		return "system";
	}
}

function apply(theme: Theme) {
	if (theme === "system") {
		delete document.documentElement.dataset.theme;
	} else {
		document.documentElement.dataset.theme = theme;
	}
}

function parse(text: string | null | undefined): Partial<ThemeOptions> {
	try {
		return knownOptions(JSON.parse(text ?? "{}"));
	} catch {
		return {};
	}
}

function savedOptions(): Partial<ThemeOptions> {
	try {
		return parse(localStorage.getItem(optionsKey));
	} catch {
		return {};
	}
}

const shownOptions = () => JSON.stringify({ ...standardTheme, ...knownOptions(document.documentElement.dataset) });
const standardOptions = () => JSON.stringify(standardTheme);

function applyOptions(chosen: Partial<ThemeOptions>) {
	const { dataset } = document.documentElement;
	const next = { ...standardTheme, ...parse(dataset.themeDefaults), ...chosen };

	for (const name of optionNames) {
		if (next[name] === standardTheme[name]) {
			delete dataset[name];
		} else {
			dataset[name] = next[name];
		}
	}
}

function subscribe(notify: () => void) {
	function sync(event: Event) {
		if (event instanceof StorageEvent) {
			apply(read());
			applyOptions(savedOptions());
		}

		notify();
	}

	window.addEventListener("storage", sync);
	window.addEventListener(changeEvent, sync);

	return () => {
		window.removeEventListener("storage", sync);
		window.removeEventListener(changeEvent, sync);
	};
}

export interface ThemeControl {
	theme: Theme;
	setTheme: (theme: Theme) => void;
	options: ThemeOptions;
	/** Saves the given options and keeps the others. */
	setOptions: (options: Partial<ThemeOptions>) => void;
	/** Returns to the options set on the `html` element. */
	resetOptions: () => void;
}

export function useTheme(): ThemeControl {
	const shown = useSyncExternalStore(subscribe, shownOptions, standardOptions);
	const options = useMemo(() => JSON.parse(shown) as ThemeOptions, [shown]);
	const theme = useSyncExternalStore(subscribe, read, () => "system" as const);

	const setTheme = useCallback((next: Theme) => {
		try {
			localStorage.setItem(storageKey, next);
		} finally {
			apply(next);
		}

		window.dispatchEvent(new Event(changeEvent));
	}, []);

	const setOptions = useCallback((changes: Partial<ThemeOptions>) => {
		const next = { ...knownOptions(JSON.parse(shownOptions())), ...changes };

		try {
			localStorage.setItem(optionsKey, JSON.stringify({ ...savedOptions(), ...changes }));
		} finally {
			applyOptions(next);
			window.dispatchEvent(new Event(changeEvent));
		}
	}, []);

	const resetOptions = useCallback(() => {
		try {
			localStorage.removeItem(optionsKey);
		} finally {
			applyOptions({});
			window.dispatchEvent(new Event(changeEvent));
		}
	}, []);

	return { theme, setTheme, options, setOptions, resetOptions };
}

/** The content of `ThemeScript`, for pages whose HTML is not rendered by React. */
export const themeScript = [
	"try{",
	`var d=document.documentElement.dataset,s=${JSON.stringify(standardTheme)},o={},n;`,
	"for(n in s)if(d[n])o[n]=d[n];",
	"d.themeDefaults=JSON.stringify(o);",
	`var t=localStorage.getItem("${storageKey}");`,
	'if(t==="light"||t==="dark")d.theme=t;',
	`var c=JSON.parse(localStorage.getItem("${optionsKey}")||"{}");`,
	"for(n in s)if(c[n]===s[n])delete d[n];else if(c[n])d[n]=c[n]",
	"}catch(e){}",
].join("");

/** Place it in the document head so that the saved theme applies before the first paint. */
export function ThemeScript({ nonce }: { nonce?: string }) {
	return <script nonce={nonce} suppressHydrationWarning dangerouslySetInnerHTML={{ __html: themeScript }} />;
}

const options: Option<Theme>[] = [
	{ value: "system", label: "System", icon: <Monitor aria-hidden="true" /> },
	{ value: "light", label: "Light", icon: <Sun aria-hidden="true" /> },
	{ value: "dark", label: "Dark", icon: <Moon aria-hidden="true" /> },
];

export function ThemeSwitch({ size = "sm" }: { size?: "sm" | "md" }) {
	const { theme, setTheme } = useTheme();
	return <SegmentedControl iconOnly label="Theme" size={size} options={options} value={theme} onValueChange={setTheme} />;
}
