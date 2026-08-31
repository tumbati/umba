"use client";

import type { HTMLMotionProps } from "motion/react";
import { motion, motionVariants, staggerChildren, transitions } from "../../lib/motion";
import { cn } from "../../lib/utils";

export interface FadeInProps extends HTMLMotionProps<"div"> {
	/** Seconds to wait before animating in. */
	delay?: number;
}

/** Fades and lifts its content in with the house spring. */
export function FadeIn({ className, delay = 0, children, ...props }: FadeInProps) {
	return (
		<motion.div
			{...props}
			className={cn(className)}
			variants={motionVariants.fadeUp}
			initial="initial"
			animate="animate"
			transition={{ ...transitions.smooth, delay }}
		>
			{children}
		</motion.div>
	);
}

export interface MotionListProps extends HTMLMotionProps<"div"> {
	/** Seconds between each child animating in. */
	gap?: number;
}

/** Staggers its children in. Wrap each child in `MotionItem`. */
export function MotionList({ className, gap = 0.05, children, ...props }: MotionListProps) {
	return (
		<motion.div
			{...props}
			className={cn(className)}
			variants={staggerChildren(gap)}
			initial="initial"
			animate="animate"
		>
			{children}
		</motion.div>
	);
}

/** A single item inside a `MotionList`. */
export function MotionItem({ className, children, ...props }: HTMLMotionProps<"div">) {
	return (
		<motion.div
			{...props}
			className={cn(className)}
			variants={motionVariants.fadeUp}
			transition={transitions.smooth}
		>
			{children}
		</motion.div>
	);
}
