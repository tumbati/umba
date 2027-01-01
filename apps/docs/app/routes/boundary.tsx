import { Button, EmptyState } from "@tumbati/umba-ui";
import { isRouteErrorResponse, Link, Outlet } from "react-router";
import type { Route } from "./+types/boundary";

export default function Boundary() {
	return <Outlet />;
}

export function ErrorBoundary({ error }: Route.ErrorBoundaryProps) {
	const missing = isRouteErrorResponse(error) && error.status === 404;

	return (
		<>
			<meta name="robots" content="noindex" />
			<EmptyState
				title={missing ? "Page not found" : "Unable to display this page"}
				description={missing ? "Check the address, or return to the home page." : "An unexpected error occurred. Reload the page to try again."}
				action={<Button render={<Link to="/" />}>Go to the home page</Button>}
			/>
		</>
	);
}
