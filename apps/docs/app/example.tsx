import type { ComponentType } from "react";
import * as actions from "./examples/actions";
import * as data from "./examples/data";
import * as feedback from "./examples/feedback";
import * as forms from "./examples/forms";
import * as overlays from "./examples/overlays";
import * as records from "./examples/records";
import * as capture from "./examples/capture";
import * as work from "./examples/work";

const files: Record<string, Record<string, unknown>> = { actions, data, feedback, forms, overlays, records, capture, work };

export function Example({ file, group, name }: { file: string; group: string; name: string }) {
	const Shown = (files[file]?.[group] as Record<string, ComponentType> | undefined)?.[name];
	return Shown ? <Shown /> : null;
}
