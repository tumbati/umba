import assert from "node:assert/strict";
import { existsSync, mkdirSync, mkdtempSync, readFileSync, symlinkSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { after, before, test } from "node:test";
import { Client } from "@modelcontextprotocol/client";
import { StdioClientTransport } from "@modelcontextprotocol/client/stdio";

const cli = path.resolve(import.meta.dirname, "../dist/index.js");
const outside = mkdtempSync(path.join(tmpdir(), "umba-outside-"));
const root = mkdtempSync(path.join(tmpdir(), "umba-mcp-"));
const client = new Client({ name: "test", version: "1.0.0" });

function project(name, settings) {
	const folder = path.join(root, name);
	mkdirSync(folder);
	writeFileSync(path.join(folder, "package.json"), "{}");
	writeFileSync(path.join(folder, "app.css"), '@import "tailwindcss";\n');

	if (settings) {
		writeFileSync(path.join(folder, "umba.json"), JSON.stringify(settings));
	}

	return folder;
}

async function call(name, args = {}) {
	const { content, isError = false } = await client.callTool({ name, arguments: args });
	return { text: content[0].text, isError };
}

before(() => client.connect(new StdioClientTransport({ command: "node", args: [cli, "mcp", "--cwd", root] })));
after(() => client.close());

test("the server lists its tools and marks the one that writes", async () => {
	const { tools } = await client.listTools();
	const writing = tools.filter(({ annotations }) => !annotations.readOnlyHint).map(({ name }) => name);

	assert.equal(tools.length, 6);
	assert.deepEqual(writing, ["add_components"]);
});

test("a search puts the closest component first", async () => {
	const { text } = await call("search_components", { query: "date range" });
	assert.match(text, /^- date-picker /);
	assert.match((await call("search_components", { query: "zzz" })).text, /^No component matches zzz/);
});

test("every listed component has examples and props", async () => {
	const { text } = await call("search_components");
	const names = text.split("\n").map((line) => line.match(/^- ([\w-]+)/)[1]);
	assert.ok(names.length > 60);

	for (const name of names) {
		const component = await call("get_component", { name });
		assert.match(component.text, /## Examples\n\n### /, name);
		assert.match(component.text, /## Props\n\n### /, name);
	}
});

test("the source code names the other files it uses", async () => {
	const { text } = await call("get_component_source", { name: "dialog" });
	assert.match(text, /^dialog\.tsx/);
	assert.match(text, /It also uses .*modal-layout\.tsx/);
});

test("the guides cover each framework and the theme", async () => {
	assert.match((await call("get_setup_guide", { framework: "next" })).text, /app\/layout\.tsx/);
	assert.match((await call("get_theme_options")).text, /data-accent.*violet/);
});

test("a preview changes nothing, and adding returns the install command", async () => {
	const folder = project("web");
	const preview = await call("add_components", { names: ["button"], folder: "web", preview: true });
	assert.match(preview.text, /Would create components\/ui\/button\.tsx/);
	assert.ok(!existsSync(path.join(folder, "components")));

	const added = await call("add_components", { names: ["Button"], folder: "web" });
	assert.match(added.text, /Created {2}components\/ui\/button\.tsx/);
	assert.match(added.text, /npm install @base-ui\/react/);
	assert.ok(existsSync(path.join(folder, "components/ui/button.tsx")));
	assert.match(readFileSync(path.join(folder, "app.css"), "utf8"), /components\/ui\/styles\.css/);
});

test("a changed file is kept unless overwriting is asked for", async () => {
	const file = path.join(project("changed"), "components/ui/kbd.tsx");
	await call("add_components", { names: ["kbd"], folder: "changed" });
	const original = readFileSync(file, "utf8");
	writeFileSync(file, "changed");

	assert.match((await call("add_components", { names: ["kbd"], folder: "changed" })).text, /Kept {5}components\/ui\/kbd\.tsx/);
	assert.equal(readFileSync(file, "utf8"), "changed");

	await call("add_components", { names: ["kbd"], folder: "changed", overwrite: true });
	assert.equal(readFileSync(file, "utf8"), original);
});

test("nothing is written outside the project folder", async () => {
	writeFileSync(path.join(outside, "package.json"), "{}");
	project("escape", { components: "../../escaped" });
	symlinkSync(outside, path.join(project("linked"), "components"));

	for (const folder of [outside, path.relative(root, outside), "escape", "linked"]) {
		const { text, isError } = await call("add_components", { names: ["kbd"], folder });
		assert.ok(isError, folder);
		assert.match(text, /outside the project folder/);
	}

	assert.ok(!existsSync(path.join(root, "../escaped")));
	assert.ok(!existsSync(path.join(outside, "ui")));
	assert.ok(!existsSync(path.join(outside, "umba.json")));
});

test("an unknown component or a path is refused", async () => {
	for (const name of ["rocket", "../index", "../../package"]) {
		const { text, isError } = await call("add_components", { names: [name], folder: "web" });
		assert.ok(isError);
		assert.match(text, /There is no component called/);
	}
});
