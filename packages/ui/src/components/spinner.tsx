import { LoaderCircle } from "lucide-react";
import { cn } from "./cn";

export function Spinner({ label, className }: { label?: string; className?: string }) {
	return (
		<LoaderCircle
			data-spinner=""
			role={label ? "status" : undefined}
			aria-label={label}
			aria-hidden={label ? undefined : true}
			className={cn("size-4 animate-spin", className)}
		/>
	);
}
