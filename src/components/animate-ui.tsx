// Animate UI (animate-ui.com) copy-in pattern: bouncy switch with a spring
// thumb and icon morph. Here it really controls the site's motion.
import { motion } from 'motion/react'
import { springs } from '../motion-tokens'

export function MotionToggle({
  on,
  onChange,
}: {
  on: boolean
  onChange: (v: boolean) => void
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={on}
      aria-label="Toggle animations"
      className={`switch${on ? ' on' : ''}`}
      onClick={() => onChange(!on)}
    >
      <motion.span className="switch-thumb" layout transition={springs.bouncy}>
        <motion.span
          key={on ? 'spark' : 'pause'}
          initial={{ scale: 0.4, rotate: -40, opacity: 0 }}
          animate={{ scale: 1, rotate: 0, opacity: 1 }}
          transition={springs.bouncy}
          aria-hidden="true"
        >
          {on ? '✦' : '❚❚'}
        </motion.span>
      </motion.span>
      <span className="switch-label">Motion {on ? 'on' : 'off'}</span>
    </button>
  )
}
