import { execFileSync } from "node:child_process";
import { readFileSync, writeFileSync } from "node:fs";
import { parseArgs } from "node:util";
import { releasesIn, unreleasedNotes, withRelease } from "./changelog.ts";

const repository = "tumbati/umba";
const branch = "master";
const changelogFile = "CHANGELOG.md";
const folders = ["packages/ui", "packages/cli"];
const manifests = folders.map((folder) => `${folder}/package.json`);
const steps = ["major", "minor", "patch"];

const help = `Usage
  pnpm release patch|minor|major   Publish a new version.
  pnpm release                     Finish a release that stopped before the end.

Options
  --dry-run   Run every check and pack the packages, without publishing or keeping any change.`;

const run = (command: string, args: string[], cwd = ".") => execFileSync(command, args, { cwd, stdio: "inherit" });
const read = (command: string, args: string[]) => execFileSync(command, args, { encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] }).trim();

function succeeds(command: string, args: string[]) {
	try {
		read(command, args);
		return true;
	} catch {
		return false;
	}
}

function ensure(condition: boolean, message: string) {
	if (!condition) {
		throw new Error(message);
	}
}

const manifestAt = (file: string): { name: string; version: string } => JSON.parse(readFileSync(file, "utf8"));

function currentVersion() {
	const [version = "", ...others] = new Set(manifests.map((file) => manifestAt(file).version));
	ensure(others.length === 0, "The packages have different versions.");
	return version;
}

function nextVersion(version: string, step: string) {
	const position = steps.indexOf(step);
	ensure(position >= 0, help);
	return version
		.split(".")
		.map((part, index) => (index < position ? part : index === position ? String(Number(part) + 1) : "0"))
		.join(".");
}

function checkRepository() {
	ensure(read("git", ["status", "--porcelain"]) === "", "Commit or discard the local changes first.");
	ensure(read("git", ["branch", "--show-current"]) === branch, `Switch to the ${branch} branch first.`);
	run("git", ["fetch", "--quiet", "origin", branch]);
	ensure(read("git", ["rev-list", "--count", `HEAD..origin/${branch}`]) === "0", "Pull the latest changes first.");
}

function checkAccounts() {
	const trusted = process.env.ACTIONS_ID_TOKEN_REQUEST_URL !== undefined;
	ensure(trusted || succeeds("npm", ["whoami"]), "Sign in to npm with npm login first.");
	ensure(succeeds("gh", ["auth", "status"]), "Sign in to GitHub with gh auth login first.");
}

function checkPackages() {
	for (const script of ["build", "typecheck", "test", "build:docs"]) {
		run("pnpm", [script]);
	}
}

function writeVersion(version: string) {
	const date = new Intl.DateTimeFormat("en-GB", { dateStyle: "long" }).format(new Date());
	writeFileSync(changelogFile, withRelease(readFileSync(changelogFile, "utf8"), version, date));

	for (const file of manifests) {
		writeFileSync(file, readFileSync(file, "utf8").replace(/"version": "[^"]+"/, `"version": "${version}"`));
	}
}

function prepare(version: string, dryRun: boolean) {
	const files = [changelogFile, ...manifests];
	const originals = files.map((file) => readFileSync(file, "utf8"));
	const restore = () => files.forEach((file, index) => writeFileSync(file, originals[index] ?? ""));

	try {
		writeVersion(version);
		checkPackages();

		if (dryRun) {
			for (const folder of folders) {
				run("pnpm", ["publish", "--dry-run", "--no-git-checks"], folder);
			}
		}
	} catch (error) {
		restore();
		throw error;
	}

	if (dryRun) {
		restore();
	} else {
		run("git", ["commit", "--quiet", "--message", `Release ${version}`, "--", ...files]);
	}
}

function publish(version: string) {
	const tag = `v${version}`;
	const notes = releasesIn(readFileSync(changelogFile, "utf8")).find((release) => release.version === version)?.notes;
	ensure(notes !== undefined, `Describe version ${version} in ${changelogFile} first.`);

	for (const folder of folders) {
		const { name } = manifestAt(`${folder}/package.json`);

		if (!succeeds("npm", ["view", `${name}@${version}`, "version"])) {
			run("pnpm", ["publish"], folder);
		}
	}

	if (!succeeds("git", ["rev-parse", "--verify", `refs/tags/${tag}`])) {
		run("git", ["tag", "--annotate", tag, "--message", `Umba ${version}`]);
	}

	run("git", ["push", "--quiet", "--atomic", "origin", branch, tag]);

	if (!succeeds("gh", ["release", "view", tag, "--repo", repository])) {
		run("gh", ["release", "create", tag, "--repo", repository, "--title", `Umba ${version}`, "--notes", notes ?? "", "--verify-tag"]);
	}
}

function main() {
	const { values, positionals } = parseArgs({ allowPositionals: true, options: { "dry-run": { type: "boolean", default: false } } });
	const [step] = positionals;
	const dryRun = values["dry-run"];
	const version = step ? nextVersion(currentVersion(), step) : currentVersion();

	ensure(!dryRun || step !== undefined, help);
	ensure(!step || unreleasedNotes(readFileSync(changelogFile, "utf8")) !== "", `Describe the changes under Unreleased in ${changelogFile} first.`);

	if (!dryRun) {
		checkRepository();
		checkAccounts();
	}

	if (step) {
		prepare(version, dryRun);
	} else {
		checkPackages();
	}

	if (!dryRun) {
		publish(version);
	}

	console.log(dryRun ? `Version ${version} is ready to release. Nothing was published.` : `Released version ${version}.`);
}

try {
	main();
} catch (error) {
	console.error(error instanceof Error ? error.message : error);
	process.exitCode = 1;
}
