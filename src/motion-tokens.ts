// Shared motion tokens for the whole portfolio.
// Curves are evaluated with the real `bezier-easing` package (gre/bezier-easing, MIT)
// and the same control points are handed to Motion (motion.dev) transitions,
// so CSS, JS and spring-adjacent tweens all share one easing language.
import BezierEasing from 'bezier-easing'

export const curves = {
  /** Entrances: fast start, long soft landing. */
  outExpo: [0.16, 1, 0.3, 1] as const,
  /** UI state changes: symmetric, snappy. */
  inOutQuint: [0.83, 0, 0.17, 1] as const,
  /** Playful overshoot for toggles / chips (Animate UI feel). */
  backOut: [0.34, 1.56, 0.64, 1] as const,
}

export const ease = {
  outExpo: BezierEasing(...curves.outExpo),
  inOutQuint: BezierEasing(...curves.inOutQuint),
  backOut: BezierEasing(...curves.backOut),
}

/** Motion spring presets — layout + gesture animation, never abrupt jumps. */
export const springs = {
  gentle: { type: 'spring', stiffness: 170, damping: 26, mass: 0.9 } as const,
  snappy: { type: 'spring', stiffness: 420, damping: 32, mass: 0.7 } as const,
  bouncy: { type: 'spring', stiffness: 500, damping: 22, mass: 0.8 } as const,
}

export const durations = { fast: 0.18, base: 0.45, slow: 0.8 }
