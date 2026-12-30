import "./globals.css";

import { ThemeScript, Toaster } from "@tumbati/tola-ui";
import type { Metadata } from "next";
import type { ReactNode } from "react";
import { DocsShell } from "./docs-shell";

export const metadata: Metadata = {
	title: { default: "Tola", template: "%s | Tola" },
	description: "The Tumbati design system.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
	return (
		<html lang="en" suppressHydrationWarning>
			<head>
				<ThemeScript />
			</head>
			<body>
				<DocsShell>{children}</DocsShell>
				<Toaster />
			</body>
		</html>
	);
}
