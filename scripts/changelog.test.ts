import assert from "node:assert/strict";
import { test } from "node:test";
import { releasesIn, unreleasedNotes, withRelease } from "./changelog.ts";

const changelog = `# Changelog

## Unreleased

- A new button.

### Themes

- A new colour.

## 0.1.0 (1 January 2027)

The first release.
`;

test("lists the published releases with their notes", () => {
	assert.deepEqual(releasesIn(changelog), [{ version: "0.1.0", date: "1 January 2027", notes: "The first release." }]);
});

test("reads the changes that are not released", () => {
	assert.equal(unreleasedNotes(changelog), "- A new button.\n\n### Themes\n\n- A new colour.");
	assert.equal(unreleasedNotes(changelog.replace(/## Unreleased[^]*?(?=## 0)/, "## Unreleased\n\n")), "");
});

test("moves the unreleased changes into a new version", () => {
	const updated = withRelease(changelog, "0.2.0", "31 January 2027");

	assert.equal(unreleasedNotes(updated), "");
	assert.deepEqual(
		releasesIn(updated).map(({ version, date }) => [version, date]),
		[["0.2.0", "31 January 2027"], ["0.1.0", "1 January 2027"]],
	);
	assert.match(releasesIn(updated)[0]?.notes ?? "", /new button[^]*new colour/);
});
