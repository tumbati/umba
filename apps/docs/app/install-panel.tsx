import { Tabs, Typeset } from "@tumbati/umba-ui";
import { Fragment } from "react";
import { Link } from "react-router";
import type { InstallGuide } from "./lib/install.server";
import { StepList } from "./page";
import { PackageCommand, SnippetBlock } from "./snippet";

export function InstallPanel({ sources, guide }: { sources: string[]; guide: InstallGuide }) {
	return (
		<Tabs
			tabs={[
				{ value: "command", label: "Command", content: <Command sources={sources} guide={guide} /> },
				{ value: "manual", label: "Manual", content: <Manual guide={guide} /> },
				{
					value: "package",
					label: "Whole package",
					content: (
						<Typeset size="sm" className="max-w-3xl">
							<p>The package contains every component. Follow the <Link to="/docs/installation">installation guide</Link> to import its theme.</p>
							<PackageCommand kind="add">@tumbati/umba-ui</PackageCommand>
						</Typeset>
					),
				},
			]}
		/>
	);
}

function Command({ sources, guide: { files, packages } }: { sources: string[]; guide: InstallGuide }) {
	return (
		<Typeset size="sm" className="max-w-3xl">
			<p>Run this command in a new or existing project. Only the files listed below are copied, together with the theme.</p>
			<PackageCommand kind="run">{`@tumbati/umba add ${sources.join(" ")}`}</PackageCommand>
			<dl>
				<dt>Files</dt>
				<dd>
					<Codes names={files} />
				</dd>
				{packages.length > 0 ? (
					<>
						<dt>Packages</dt>
						<dd>
							<Codes names={packages} />
						</dd>
					</>
				) : null}
			</dl>
		</Typeset>
	);
}

function Manual({ guide: { packages, sources, related } }: { guide: InstallGuide }) {
	return (
		<StepList
			steps={[
				{
					title: "Prepare the project",
					body: (
						<p>
							Complete the <Link to="/docs/installation/manual">manual installation</Link> once, to add the theme and the shared files.
						</p>
					),
				},
				...(packages.length > 0
					? [{ title: "Install the packages", body: <PackageCommand kind="add">{packages.join(" ")}</PackageCommand> }]
					: []),
				...(related.length > 0
					? [
							{
								title: "Add the components it uses",
								body: (
									<p>
										{related.map(({ slug, title }, index) => (
											<Fragment key={slug}>
												{index > 0 ? ", " : null}
												<Link to={`/components/${slug}`}>{title}</Link>
											</Fragment>
										))}
									</p>
								),
							},
						]
					: []),
				{
					title: "Copy the source code",
					body: (
						<>
							<p>Save each file in the components folder of the project.</p>
							{sources.map(({ file, ...snippet }) => (
								<SnippetBlock key={file} snippet={snippet} title={`components/ui/${file}`} className="max-h-96 overflow-auto" />
							))}
						</>
					),
				},
			]}
		/>
	);
}

function Codes({ names }: { names: string[] }) {
	return names.map((name, index) => (
		<Fragment key={name}>
			{index > 0 ? ", " : null}
			<code>{name}</code>
		</Fragment>
	));
}
