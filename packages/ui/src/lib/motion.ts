"use client";

import type { Transition, Variants } from "motion/react";

export type { HTMLMotionProps, Transition, Variants } from "motion/react";
export { AnimatePresence, MotionConfig, motion, useReducedMotion } from "motion/react";

/**
 * Tumbati motion signatures — an Apple-smooth feel: spring physics with a gentle bounce and natural
 * deceleration, never a linear tween. Prefer these presets over ad-hoc timings so motion across the
 * app reads as one system.
 */
export const durations = {
	fast: 0.2,
	base: 0.32,
	slow: 0.45,
} as const;

/** Cubic-bezier easings for the tween cases. `smooth` is Apple's iOS deceleration curve. */
export const easings = {
	smooth: [0.32, 0.72, 0, 1],
	standard: [0.4, 0, 0.2, 1],
} as const;

/**
 * The signature transitions. Springs are the default (natural, slightly elastic); the tweens are for
 * opacity-only fades where a spring would be overkill.
 */
export const transitions = {
	smooth: { type: "spring", visualDuration: 0.4, bounce: 0.2 },
	snappy: { type: "spring", visualDuration: 0.28, bounce: 0.14 },
	gentle: { type: "spring", visualDuration: 0.6, bounce: 0.24 },
	fade: { duration: durations.base, ease: easings.smooth },
	fadeFast: { duration: durations.fast, ease: easings.smooth },
} satisfies Record<string, Transition>;

/** Reusable enter/exit variants. Pair `initial="initial" animate="animate" exit="exit"`. */
export const motionVariants = {
	fade: {
		initial: { opacity: 0 },
		animate: { opacity: 1 },
		exit: { opacity: 0 },
	},
	fadeUp: {
		initial: { opacity: 0, y: 10 },
		animate: { opacity: 1, y: 0 },
		exit: { opacity: 0, y: 10 },
	},
	scaleIn: {
		initial: { opacity: 0, scale: 0.96 },
		animate: { opacity: 1, scale: 1 },
		exit: { opacity: 0, scale: 0.96 },
	},
	slideRight: {
		initial: { opacity: 0, x: -12 },
		animate: { opacity: 1, x: 0 },
		exit: { opacity: 0, x: -12 },
	},
} satisfies Record<string, Variants>;

/** A parent variant that staggers its children (each child should carry an enter variant). */
export function staggerChildren(gap = 0.05): Variants {
	return { animate: { transition: { staggerChildren: gap } } };
}
