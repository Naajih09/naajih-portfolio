// React Bits (reactbits.dev, MIT + Commons Clause) copy-in text animation:
// SplitText — letter-by-letter spring reveal with blur, reduced-motion safe.
import { motion } from 'motion/react'
import { springs } from '../motion-tokens'

export function SplitText({ text, className }: { text: string; className?: string }) {
  const words = text.split(' ')
  let letterIndex = 0
  return (
    <span className={className} aria-label={text} role="text">
      {words.map((word, wi) => (
        <span key={wi} className="split-word" aria-hidden="true">
          {[...word].map((ch, ci) => {
            const delay = letterIndex++ * 0.028
            return (
              <motion.span
                key={ci}
                className="split-letter"
                initial={{ opacity: 0, y: '0.55em', rotateX: -70, filter: 'blur(6px)' }}
                animate={{ opacity: 1, y: 0, rotateX: 0, filter: 'blur(0px)' }}
                transition={{ ...springs.gentle, delay }}
              >
                {ch}
              </motion.span>
            )
          })}
          {wi < words.length - 1 ? '\u00A0' : ''}
        </span>
      ))}
    </span>
  )
}
