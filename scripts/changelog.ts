export interface Release {
	version: string;
	date: string;
	notes: string;
}

const unreleasedHeading = "## Unreleased\n";
const releaseHeading = /^## (\d+\.\d+\.\d+) \((.+)\)\n/;

const sectionsOf = (changelog: string) => changelog.split(/^(?=## )/m).slice(1);

export const releasesIn = (changelog: string): Release[] =>
	sectionsOf(changelog).flatMap((section) => {
		const [heading, version, date] = releaseHeading.exec(section) ?? [];
		return heading && version && date ? [{ version, date, notes: section.slice(heading.length).trim() }] : [];
	});

export const unreleasedNotes = (changelog: string) =>
	sectionsOf(changelog)
		.find((section) => section.startsWith(unreleasedHeading))
		?.slice(unreleasedHeading.length)
		.trim() ?? "";

export const withRelease = (changelog: string, version: string, date: string) =>
	changelog.replace(unreleasedHeading, `${unreleasedHeading}\n## ${version} (${date})\n`);
