import { Badge, Button, Card, CardContent, CardDescription, CardHeader, CardTitle } from "@tumbati/tola-ui";
import { ArrowRightIcon } from "lucide-react";
import Link from "next/link";

import { ThemeToggle } from "./theme-toggle";
import { navGroups } from "./components/nav-data";

export default function Home() {
	return (
		<div className="mx-auto flex min-h-svh w-full max-w-4xl flex-col gap-16 px-6 py-16">
			<header className="flex items-center justify-between">
				<div className="flex items-center gap-2 font-semibold tracking-tight">
					<span className="flex size-6 items-center justify-center rounded-md bg-primary text-primary-foreground text-xs">
						T
					</span>
					Tola
				</div>
				<ThemeToggle />
			</header>

			<div className="flex flex-col gap-4">
				<Badge variant="secondary" className="w-fit">
					Component showcase
				</Badge>
				<h1 className="max-w-xl font-semibold text-4xl tracking-tight">
					Tumbati's source-first UI component system.
				</h1>
				<p className="max-w-xl text-muted-foreground">
					Every component in <code className="text-foreground">@tumbati/tola-ui</code>, rendered live so
					you can see variants, states, and motion before you copy the source into your own project.
				</p>
				<div>
					<Button render={<Link href="/components/button" />}>
						Browse components
						<ArrowRightIcon />
					</Button>
				</div>
			</div>

			<div className="grid gap-4 sm:grid-cols-2">
				{navGroups.map((group) => (
					<Card key={group.title}>
						<CardHeader>
							<CardTitle>{group.title}</CardTitle>
							<CardDescription>{group.items.length} components</CardDescription>
						</CardHeader>
						<CardContent className="flex flex-wrap gap-1.5">
							{group.items.slice(0, 6).map((item) => (
								<Link
									key={item.slug}
									href={`/components/${item.slug}`}
									className="rounded-md bg-muted px-2 py-1 text-xs hover:bg-accent hover:text-accent-foreground"
								>
									{item.title}
								</Link>
							))}
						</CardContent>
					</Card>
				))}
			</div>
		</div>
	);
}
