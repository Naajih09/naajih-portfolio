// Magic UI (magicui.design, MIT) copy-in micro-interactions, adapted to
// Naajih's real colours + small pill buttons: BorderBeam, Marquee, ShimmerButton.
import { motion } from 'motion/react'
import type { ReactNode } from 'react'
import { curves, durations } from '../motion-tokens'

/** Animated beam travelling around a card border (Magic UI Border Beam). */
export function BorderBeam() {
  return (
    <span className="border-beam" aria-hidden="true">
      <motion.span
        className="border-beam-dot"
        animate={{ offsetDistance: ['0%', '100%'] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'linear' }}
      />
    </span>
  )
}

/** Infinite skills marquee (Magic UI Marquee), pauses on hover/focus. */
export function Marquee({ children, reverse = false }: { children: ReactNode; reverse?: boolean }) {
  return (
    <div className="marquee" aria-hidden="false">
      <div className={`marquee-track${reverse ? ' reverse' : ''}`}>
        <div className="marquee-row">{children}</div>
        <div className="marquee-row" aria-hidden="true">{children}</div>
      </div>
    </div>
  )
}

/** Shimmer CTA (Magic UI Shimmer Button) with Motion press spring. */
export function ShimmerButton({ href, children }: { href: string; children: ReactNode }) {
  return (
    <motion.a
      className="btn solid shimmer"
      href={href}
      whileHover={{ y: -1 }}
      whileTap={{ scale: 0.96 }}
      transition={{ duration: durations.fast, ease: [...curves.outExpo] }}
    >
      <span className="shimmer-sweep" aria-hidden="true" />
      {children}
    </motion.a>
  )
}
