import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { test } from "node:test";

const cli = path.resolve(import.meta.dirname, "../dist/index.js");

function project(dependencies) {
	const cwd = mkdtempSync(path.join(tmpdir(), "umba-"));
	writeFileSync(path.join(cwd, "package.json"), JSON.stringify({ dependencies }));
	return cwd;
}

const run = (cwd, ...args) => execFileSync("node", [cli, ...args, "--skip-install"], { cwd, encoding: "utf8", stdio: "pipe" });
const filesIn = (cwd) => readdirSync(path.join(cwd, "components/ui"));
const read = (cwd, file) => readFileSync(path.join(cwd, "components/ui", file), "utf8");

test("a project with the package receives one file that imports the rest from it", () => {
	const cwd = project({ "@tumbati/umba-ui": "0.1.0" });
	run(cwd, "add", "dialog");

	assert.deepEqual(filesIn(cwd), ["dialog.tsx"]);
	assert.match(read(cwd, "dialog.tsx"), /from "@tumbati\/umba-ui"/);
	assert.doesNotMatch(read(cwd, "dialog.tsx"), /from "\.\//);
});

test("components copied together import each other from their copies", () => {
	const cwd = project({ "@tumbati/umba-ui": "0.1.0" });
	run(cwd, "add", "dialog", "button");

	assert.match(read(cwd, "dialog.tsx"), /from "\.\/button"/);
});

test("a project without the package receives everything the component needs", () => {
	const cwd = project({});
	const output = run(cwd, "add", "dialog");
	const files = filesIn(cwd);

	for (const file of files.filter((name) => !name.endsWith(".css"))) {
		for (const [, target] of read(cwd, file).matchAll(/from "\.\/([^"]+)"/g)) {
			assert.ok(files.includes(`${target}.tsx`) || files.includes(`${target}.ts`), `${file} needs ${target}`);
		}
	}

	assert.ok(files.includes("styles.css") && files.includes("themes.css"));
	assert.match(output, /npm install .*@base-ui\/react@\^1/);
});

test("a file the project has changed is kept unless overwriting is asked for", () => {
	const cwd = project({ "@tumbati/umba-ui": "0.1.0" });
	run(cwd, "add", "badge");
	writeFileSync(path.join(cwd, "components/ui/badge.tsx"), "changed");

	run(cwd, "add", "badge");
	assert.equal(read(cwd, "badge.tsx"), "changed");

	run(cwd, "add", "badge", "--overwrite");
	assert.notEqual(read(cwd, "badge.tsx"), "changed");
});

test("only the named component and what it imports are copied", () => {
	const cwd = project({});
	run(cwd, "add", "badge");
	assert.deepEqual(filesIn(cwd), ["badge.tsx", "cn.ts", "styles.css", "styles.ts", "themes.css"]);
});

test("a linked copy imports separate entry points by their own address", () => {
	const cwd = project({ "@tumbati/umba-ui": "0.1.0" });
	run(cwd, "add", "phone-input");
	assert.match(read(cwd, "phone-input.tsx"), /from "@tumbati\/umba-ui"/);
	assert.doesNotMatch(read(cwd, "phone-input.tsx"), /from "\.\//);
});

test("every component can be copied at once", () => {
	const cwd = project({});
	run(cwd, "add", "--all");
	assert.equal(filesIn(cwd).filter((file) => file.endsWith(".tsx")).length, run(cwd, "list").trim().split("\n").length);
});

test("an unknown component is refused by name", () => {
	assert.throws(() => run(project({}), "add", "carousel"), /There is no component called carousel/);
});

function existing(files, dependencies = {}) {
	const cwd = project(dependencies);

	for (const [file, content] of Object.entries(files)) {
		mkdirSync(path.dirname(path.join(cwd, file)), { recursive: true });
		writeFileSync(path.join(cwd, file), content);
	}

	return { cwd, text: (file) => readFileSync(path.join(cwd, file), "utf8") };
}

test("one command adds a component to an existing project and keeps its styles", () => {
	const { cwd, text } = existing({ "src/index.css": '@import "tailwindcss";\n\n.hero { color: red; }\n' });
	run(cwd, "add", "button");

	const expected = '@import "tailwindcss";\n@import "./components/ui/styles.css";\n@import "./components/ui/themes.css";\n\n.hero { color: red; }\n';
	assert.equal(text("src/index.css"), expected);
	assert.deepEqual(JSON.parse(text("umba.json")), { components: "src/components/ui", stylesheet: "src/index.css" });

	run(cwd, "add", "badge");
	assert.equal(text("src/index.css"), expected);
	assert.ok(existsSync(path.join(cwd, "src/components/ui/badge.tsx")));
});

test("later components go to the folder chosen the first time", () => {
	const { cwd } = existing({ "src/index.css": '@import "tailwindcss";' });
	run(cwd, "add", "button", "--dir", "src/shared/umba");
	run(cwd, "add", "badge");
	assert.ok(existsSync(path.join(cwd, "src/shared/umba/badge.tsx")));
});

test("a Next.js project keeps components beside the app folder", () => {
	const { cwd, text } = existing({ "app/globals.css": "@import 'tailwindcss' source('.');" }, { next: "16" });
	run(cwd, "add", "button");
	assert.match(text("app/globals.css"), /source\('\.'\);\n@import "\.\.\/components\/ui\/styles\.css";/);
});

test("a project that uses shadcn receives its components in a separate folder", () => {
	const { cwd, text } = existing({ "components.json": "{}", "src/components/ui/button.tsx": "original", "src/index.css": '@import "tailwindcss";' });
	run(cwd, "add", "button");
	assert.equal(text("src/components/ui/button.tsx"), "original");
	assert.ok(existsSync(path.join(cwd, "src/components/umba/button.tsx")));
});

test("a dry run changes nothing", () => {
	const { cwd, text } = existing({ "src/index.css": '@import "tailwindcss";' });
	assert.match(run(cwd, "add", "button", "--dry-run"), /Would create src\/components\/ui\/button\.tsx/);
	assert.equal(text("src/index.css"), '@import "tailwindcss";');
	assert.deepEqual(readdirSync(path.join(cwd, "src")), ["index.css"]);
});

test("a project with the package imports the theme from it", () => {
	const { cwd, text } = existing({ "src/index.css": '@import "tailwindcss";' }, { "@tumbati/umba-ui": "0.1.0" });
	run(cwd, "init");
	assert.match(text("src/index.css"), /@import "@tumbati\/umba-ui\/styles\.css";/);
	assert.ok(!existsSync(path.join(cwd, "src/components")));
});

test("a project without Tailwind CSS is told what to add", () => {
	assert.match(run(project({}), "add", "button"), /Set up Tailwind CSS 4\.2 or later/);
});
