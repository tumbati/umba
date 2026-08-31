#!/usr/bin/env node
import { Command } from "commander";
import { add } from "./commands/add.js";
import { init } from "./commands/init.js";
import { list } from "./commands/list.js";

const program = new Command();

program.name("tola").description("Source-first CLI for the Tola design system.").version("0.0.1");

program
	.command("init")
	.description("Set up Tola in the current project: design tokens, cn() helper, components.json")
	.option("-y, --yes", "skip prompts and use defaults", false)
	.option("--cwd <path>", "target directory", process.cwd())
	.option("--css <path>", "path to your global stylesheet")
	.option("--components <path>", "path to write components into")
	.option("--lib <path>", "path to write shared lib helpers into")
	.option("--hooks <path>", "path to write shared hooks into")
	.action(async (opts) => {
		await init({
			cwd: opts.cwd,
			yes: opts.yes,
			css: opts.css,
			components: opts.components,
			lib: opts.lib,
			hooks: opts.hooks,
		});
	});

program
	.command("add")
	.description("Add one or more components, copying their source into your project")
	.argument("<components...>", "component names, e.g. button card dialog")
	.option("-o, --overwrite", "overwrite existing files without prompting", false)
	.option("-y, --yes", "skip prompts; skip files that already exist", false)
	.option("--cwd <path>", "target directory", process.cwd())
	.action(async (components: string[], opts) => {
		await add(components, { cwd: opts.cwd, overwrite: opts.overwrite, yes: opts.yes });
	});

program
	.command("list")
	.description("List every available component")
	.action(() => {
		list();
	});

program.parseAsync();
