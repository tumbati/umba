import { focusRing } from "@tumbati/umba-ui";
import { Link, useRouteLoaderData } from "react-router";
import type { loader } from "./root";

export function VersionLink() {
	const version = useRouteLoaderData<typeof loader>("root")?.version;

	return version ? (
		<Link
			to="/docs/changelog"
			aria-label={`v${version}, view the changelog`}
			className={`rounded-full border px-2.5 py-1 font-mono text-xs text-muted-foreground tabular-nums transition-colors hover:bg-accent hover:text-foreground max-md:hidden ${focusRing}`}
		>
			v{version}
		</Link>
	) : null;
}
