import { marked } from "marked";
import changelog from "../../../../CHANGELOG.md?raw";
import { releasesIn } from "../../../../scripts/changelog";

const publicAddress = "https://umba.tumbati.com";

export const releases = releasesIn(changelog).map(({ version, date, notes }) => ({
	version,
	date,
	html: marked.parse(notes, { async: false }).replaceAll(`href="${publicAddress}/`, 'href="/'),
}));
