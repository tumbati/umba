#!/usr/bin/env node
import path from "node:path";
import { parseArgs } from "node:util";
import { packagesOf } from "./modules";
import { copy, install, openProject, setUp } from "./project";
import { componentNames, packageName, readLinked, readStandalone } from "./source";

const help = `Usage
  umba add <component...>      Copy only these components into the project.
  umba add --all               Copy every component.
  umba init                    Set up the theme without copying a component.
  umba list                    List the available components.

Options
  --dir <path>    The folder for components. The default is components/ui, inside src or app when one exists.
  --css <path>    The stylesheet that imports Tailwind CSS. It is found automatically by default.
  --cwd <path>    The project folder. The default is the current folder.
  --dry-run       Display the changes without making them.
  --overwrite     Replace files that already exist.
  --skip-install  Display the packages that are missing, without installing them.
  --standalone    Copy all required files, even if the project uses the ${packageName} package.`;

function main() {
	const { values, positionals } = parseArgs({
		allowPositionals: true,
		options: {
			dir: { type: "string" },
			css: { type: "string" },
			cwd: { type: "string", default: "." },
			all: { type: "boolean", default: false },
			"dry-run": { type: "boolean", default: false },
			overwrite: { type: "boolean", default: false },
			"skip-install": { type: "boolean", default: false },
			standalone: { type: "boolean", default: false },
			help: { type: "boolean", short: "h", default: false },
		},
	});
	const [command, ...given] = positionals;
	const names = values.all ? componentNames() : [...new Set(given)];

	if (command === "list") {
		console.log(componentNames().join("\n"));
	} else if (!values.help && (command === "init" || (command === "add" && names.length > 0))) {
		const project = openProject({
			...values,
			cwd: path.resolve(values.cwd),
			dryRun: values["dry-run"],
			skipInstall: values["skip-install"],
		});
		const files = command === "init" ? [] : project.linked ? readLinked(names) : readStandalone(names);

		copy(project, files);
		setUp(project);
		install(project, packagesOf(files));
	} else {
		console.log(help);
		process.exitCode = values.help ? 0 : 1;
	}
}

try {
	main();
} catch (error) {
	console.error(error instanceof Error ? error.message : error);
	process.exitCode = 1;
}
