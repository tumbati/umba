"use client";

import { Avatar as AvatarPrimitive } from "@base-ui/react/avatar";
import { cn } from "./cn";

type AvatarSize = "sm" | "md" | "lg";

const sizes: Record<AvatarSize, string> = {
	sm: "size-6 text-[0.625rem]",
	md: "size-8 text-xs",
	lg: "size-12 text-base",
};

function initialsOf(name: string): string {
	const words = name.trim().split(/\s+/);
	return [words[0], words.length > 1 ? words.at(-1) : undefined].map((word) => word?.[0] ?? "").join("").toUpperCase();
}

export function Avatar({
	name,
	src,
	size = "md",
	className,
}: {
	name: string;
	src?: string;
	size?: AvatarSize;
	className?: string;
}) {
	return (
		<AvatarPrimitive.Root
			role="img"
			aria-label={name}
			className={cn(
				"inline-flex shrink-0 items-center justify-center overflow-hidden rounded-full bg-muted font-medium text-surface-foreground ring-1 ring-border select-none",
				sizes[size],
				className,
			)}
		>
			{src ? <AvatarPrimitive.Image src={src} alt="" className="size-full object-cover" /> : null}
			<AvatarPrimitive.Fallback aria-hidden="true">{initialsOf(name)}</AvatarPrimitive.Fallback>
		</AvatarPrimitive.Root>
	);
}

export function AvatarStack({
	people,
	max = 4,
	size = "md",
}: {
	people: { name: string; src?: string }[];
	max?: number;
	size?: AvatarSize;
}) {
	const hidden = people.slice(max);

	return (
		<div className="flex -space-x-2 *:ring-2 *:ring-background">
			{people.slice(0, max).map((person) => (
				<Avatar key={person.name} size={size} {...person} />
			))}
			{hidden.length > 0 ? (
				<span
					role="img"
					aria-label={`${hidden.length} more`}
					title={hidden.map((person) => person.name).join(", ")}
					className={cn(
						"inline-flex shrink-0 items-center justify-center rounded-full bg-muted font-medium text-muted-foreground tabular-nums",
						sizes[size],
					)}
				>
					+{hidden.length}
				</span>
			) : null}
		</div>
	);
}
