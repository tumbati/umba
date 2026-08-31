import "./globals.css";

import { ThemeProvider, Toaster } from "@tumbati/tola-ui";
import type { Metadata } from "next";
import type * as React from "react";

export const metadata: Metadata = {
	title: {
		default: "Tola",
		template: "%s · Tola",
	},
	description: "Tumbati's source-first UI component system.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
	return (
		<html lang="en" suppressHydrationWarning>
			<body className="font-sans antialiased">
				<ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
					{children}
					<Toaster />
				</ThemeProvider>
			</body>
		</html>
	);
}
