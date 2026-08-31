"use client";

import { Button } from "@tumbati/tola-ui";
import { MoonIcon, SunIcon } from "lucide-react";
import { useTheme } from "next-themes";
import * as React from "react";

export function ThemeToggle() {
	const { resolvedTheme, setTheme } = useTheme();
	const [mounted, setMounted] = React.useState(false);

	React.useEffect(() => setMounted(true), []);

	if (!mounted) {
		return <Button variant="ghost" size="icon-sm" aria-label="Toggle theme" />;
	}

	return (
		<Button
			variant="ghost"
			size="icon-sm"
			aria-label="Toggle theme"
			onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
		>
			{resolvedTheme === "dark" ? <SunIcon /> : <MoonIcon />}
		</Button>
	);
}
