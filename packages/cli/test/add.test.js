import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { mkdtempSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { test } from "node:test";

const cli = path.resolve(import.meta.dirname, "../dist/index.js");

function project(dependencies) {
	const cwd = mkdtempSync(path.join(tmpdir(), "tola-"));
	writeFileSync(path.join(cwd, "package.json"), JSON.stringify({ dependencies }));
	return cwd;
}

const run = (cwd, ...args) => execFileSync("node", [cli, ...args], { cwd, encoding: "utf8", stdio: "pipe" });
const filesIn = (cwd) => readdirSync(path.join(cwd, "components/ui"));
const read = (cwd, file) => readFileSync(path.join(cwd, "components/ui", file), "utf8");

test("a project with the package receives one file that imports the rest from it", () => {
	const cwd = project({ "@tumbati/tola-ui": "0.1.0" });
	run(cwd, "add", "dialog");

	assert.deepEqual(filesIn(cwd), ["dialog.tsx"]);
	assert.match(read(cwd, "dialog.tsx"), /from "@tumbati\/tola-ui"/);
	assert.doesNotMatch(read(cwd, "dialog.tsx"), /from "\.\//);
});

test("components copied together import each other from their copies", () => {
	const cwd = project({ "@tumbati/tola-ui": "0.1.0" });
	run(cwd, "add", "dialog", "button");

	assert.match(read(cwd, "dialog.tsx"), /from "\.\/button"/);
});

test("a project without the package receives everything the component needs", () => {
	const cwd = project({});
	const output = run(cwd, "add", "dialog");
	const files = filesIn(cwd);

	for (const file of files.filter((name) => name !== "styles.css")) {
		for (const [, target] of read(cwd, file).matchAll(/from "\.\/([^"]+)"/g)) {
			assert.ok(files.includes(`${target}.tsx`) || files.includes(`${target}.ts`), `${file} needs ${target}`);
		}
	}

	assert.ok(files.includes("styles.css"));
	assert.match(output, /npm install .*@base-ui\/react/);
});

test("a file the project has changed is kept unless overwriting is asked for", () => {
	const cwd = project({ "@tumbati/tola-ui": "0.1.0" });
	run(cwd, "add", "badge");
	writeFileSync(path.join(cwd, "components/ui/badge.tsx"), "changed");

	run(cwd, "add", "badge");
	assert.equal(read(cwd, "badge.tsx"), "changed");

	run(cwd, "add", "badge", "--overwrite");
	assert.notEqual(read(cwd, "badge.tsx"), "changed");
});

test("an unknown component is refused by name", () => {
	assert.throws(() => run(project({}), "add", "carousel"), /There is no component called carousel/);
});
