"use client";

import { AppShell, Breadcrumbs, Button, CommandPalette, Kbd, ThemeSwitch } from "@tumbati/tola-ui";
import { House, Palette, Search } from "lucide-react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import type { ReactNode } from "react";
import { catalog, entries } from "~/lib/catalog";
import { Logo } from "./logo";

const guides = [
	{ label: "Overview", href: "/", icon: <House aria-hidden="true" /> },
	{ label: "Foundations", href: "/foundations", icon: <Palette aria-hidden="true" /> },
];

export function DocsShell({ children }: { children: ReactNode }) {
	const pathname = usePathname();
	const router = useRouter();
	const component = entries.find((entry) => pathname === `/components/${entry.slug}`);
	const guide = guides.find((page) => page.href === pathname);

	return (
		<AppShell
			brand={<Logo />}
			nav={[
				{
					items: guides.map(({ label, href, icon }) => ({
						label,
						icon,
						render: <Link href={href} />,
						active: pathname === href,
					})),
				},
				...catalog.map((group) => ({
					label: group.label,
					items: group.entries.map(({ slug, title }) => ({
						label: title,
						render: <Link href={`/components/${slug}`} />,
						active: pathname === `/components/${slug}`,
					})),
				})),
			]}
			header={
				<>
					<Breadcrumbs
						items={component ? [{ label: "Components" }, { label: component.title }] : [{ label: guide?.label ?? "Tola" }]}
					/>
					<div className="flex shrink-0 items-center gap-2">
						<CommandPalette
							placeholder="Search the documentation"
							trigger={
								<Button size="sm" aria-label="Search" className="font-normal text-muted-foreground sm:w-48 sm:justify-start">
									<Search aria-hidden="true" />
									<span className="max-sm:hidden">Search</span>
									<Kbd className="-mr-1 ml-auto max-sm:hidden">Ctrl K</Kbd>
								</Button>
							}
							groups={[
								{
									label: "Guides",
									items: guides.map(({ label, href, icon }) => ({ id: href, label, icon, onSelect: () => router.push(href) })),
								},
								...catalog.map((group) => ({
									label: group.label,
									items: group.entries.map(({ slug, title, description }) => ({
										id: slug,
										label: title,
										keywords: [description],
										onSelect: () => router.push(`/components/${slug}`),
									})),
								})),
							]}
						/>
						<ThemeSwitch />
					</div>
				</>
			}
		>
			<div className="mx-auto w-full max-w-4xl pb-16">{children}</div>
		</AppShell>
	);
}
