import { packagesOf } from "./modules";
import { copy, install, type Options, openProject, setUp } from "./project";
import { readLinked, readStandalone } from "./source";

export function addComponents(names: readonly string[], options: Options) {
	const project = openProject(options);
	const files = project.linked ? readLinked(names) : readStandalone(names);

	copy(project, files);
	setUp(project);
	install(project, packagesOf(files));
}
