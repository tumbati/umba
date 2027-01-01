import { Code } from "@tumbati/umba-ui";
import { TableFrame } from "./table-frame";
import type { ComponentApi, Prop } from "./lib/api.server";

export function ApiTable({ name, props }: ComponentApi) {
	return (
		<div className="grid min-w-0 gap-3">
			<h3 className="font-mono text-sm font-medium">{name}</h3>
			{props.length > 0 ? (
				<TableFrame label={`Props of ${name}`}>
					<table aria-label={`Props of ${name}`} className="w-full text-left text-ui">
						<thead className="border-b text-muted-foreground *:*:px-4 *:*:py-2.5 *:*:font-medium">
							<tr>
								<th scope="col">Prop</th>
								<th scope="col">Type</th>
								<th scope="col">Default</th>
							</tr>
						</thead>
						<tbody className="divide-y *:*:px-4 *:*:py-3 *:*:align-top">
							{props.map((prop) => (
								<PropRow key={prop.name} {...prop} />
							))}
						</tbody>
					</table>
				</TableFrame>
			) : (
				<p className="text-sm text-muted-foreground">Accepts the attributes of the underlying HTML element.</p>
			)}
		</div>
	);
}

function PropRow({ name, type, required, fallback, description }: Prop) {
	return (
		<tr>
			<td className="min-w-52">
				<span className="font-mono font-medium">{name}</span>
				{required ? <span className="ml-2 text-xs text-muted-foreground">Required</span> : null}
				{description ? <p className="mt-1 max-w-sm text-pretty text-muted-foreground">{withCode(description)}</p> : null}
			</td>
			<td className="min-w-48 font-mono text-xs leading-5 break-words text-muted-foreground">{type}</td>
			<td className="font-mono text-xs leading-5 whitespace-nowrap">{fallback ?? <span className="text-muted-foreground">None</span>}</td>
		</tr>
	);
}

function withCode(text: string) {
	return text.split("`").map((part, index) => (index % 2 === 1 ? <Code key={index}>{part}</Code> : part));
}
