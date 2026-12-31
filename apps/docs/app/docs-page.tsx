import type { ReactNode } from "react";
import { Contents } from "./contents";
import { neighboursOf, type Page } from "./lib/pages";
import { PageIntro, PageSection, PageTurner } from "./page";

export interface DocsSection {
	id: string;
	title: string;
	description?: string;
	body: ReactNode;
}

export function DocsPage({ page, sections, lead }: { page: Page; sections: DocsSection[]; lead?: ReactNode }) {
	return (
		<>
			<PageIntro title={page.title} description={page.description} />
			<div className="xl:grid xl:grid-cols-[minmax(0,1fr)_14rem]">
				<div className="min-w-0 xl:border-r">
					{lead}
					{sections.map(({ id, title, description, body }) => (
						<PageSection key={id} id={id} title={title} description={description}>
							{body}
						</PageSection>
					))}
				</div>
				<aside className="max-xl:hidden">
					<Contents key={page.href} items={sections} />
				</aside>
			</div>
			<PageTurner {...neighboursOf(page.href)} />
		</>
	);
}
