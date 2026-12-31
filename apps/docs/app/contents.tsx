import { useEffect, useState } from "react";

const readingLine = 160;

function sectionInView(ids: string[]): string | undefined {
	const { scrollHeight, clientHeight, scrollTop } = document.documentElement;

	if (scrollTop > 0 && scrollTop + clientHeight >= scrollHeight - 2) {
		return ids.at(-1);
	}

	return ids.findLast((id) => (document.getElementById(id)?.getBoundingClientRect().top ?? Infinity) <= readingLine) ?? ids[0];
}

export function Contents({ items }: { items: { id: string; title: string }[] }) {
	const [active, setActive] = useState(items[0]?.id);

	useEffect(() => {
		const update = () => setActive(sectionInView(items.map(({ id }) => id)));

		update();
		window.addEventListener("scroll", update, { passive: true });
		return () => window.removeEventListener("scroll", update);
	}, [items]);

	return (
		<nav aria-label="On this page" className="sticky top-14 grid gap-3 px-6 py-12 text-ui">
			<p className="font-medium">On this page</p>
			<ul className="border-l">
				{items.map(({ id, title }) => (
					<li key={id}>
						<a
							href={`#${id}`}
							aria-current={id === active ? "location" : undefined}
							className="-ml-px block border-l border-transparent py-1.5 pl-4 text-muted-foreground outline-none transition-colors hover:text-foreground focus-visible:text-foreground focus-visible:underline aria-[current=location]:border-selected aria-[current=location]:font-medium aria-[current=location]:text-foreground"
						>
							{title}
						</a>
					</li>
				))}
			</ul>
		</nav>
	);
}
