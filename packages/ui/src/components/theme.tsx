"use client";

import { Monitor, Moon, Sun } from "lucide-react";
import { useCallback, useSyncExternalStore } from "react";
import type { Option } from "./option";
import { SegmentedControl } from "./segmented-control";

export type Theme = "system" | "light" | "dark";

const storageKey = "theme";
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

function subscribe(notify: () => void) {
	function sync(event: Event) {
		if (event instanceof StorageEvent) {
			apply(read());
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

export function useTheme(): { theme: Theme; setTheme: (theme: Theme) => void } {
	const theme = useSyncExternalStore(subscribe, read, () => "system" as const);

	const setTheme = useCallback((next: Theme) => {
		try {
			localStorage.setItem(storageKey, next);
		} finally {
			apply(next);
		}

		window.dispatchEvent(new Event(changeEvent));
	}, []);

	return { theme, setTheme };
}

const script = `try{var t=localStorage.getItem("${storageKey}");if(t==="light"||t==="dark")document.documentElement.dataset.theme=t}catch(e){}`;

/** Place it in the document head so that the saved theme applies before the first paint. */
export function ThemeScript({ nonce }: { nonce?: string }) {
	return <script nonce={nonce} suppressHydrationWarning dangerouslySetInnerHTML={{ __html: script }} />;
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
