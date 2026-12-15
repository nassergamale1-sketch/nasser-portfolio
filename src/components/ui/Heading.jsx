import { motion, useReducedMotion } from 'framer-motion'
import { EASE, VIEWPORT } from '../../lib/motion'

// "01 ── LABEL": the number fades in, the rule draws itself, the label slides out of it.
export function Kicker({ num, children, className = '' }) {
  const gentle = useReducedMotion()
  return (
    <motion.p
      initial="hidden"
      whileInView="show"
      viewport={VIEWPORT}
      transition={{ staggerChildren: 0.12 }}
      className={`flex items-center gap-3 font-mono text-xs uppercase tracking-[0.25em] text-acid ${className}`}
    >
      <motion.span variants={{ hidden: { opacity: 0 }, show: { opacity: 1 } }} className="text-mute">{num}</motion.span>
      <motion.span
        aria-hidden="true"
        variants={{ hidden: { scaleX: 0 }, show: { scaleX: 1, transition: { duration: gentle ? 0.3 : 0.7, ease: EASE } } }}
        className="h-px w-10 origin-left bg-acid/60 rtl:origin-right"
      />
      <motion.span
        variants={{
          hidden: gentle ? { opacity: 0 } : { opacity: 0, x: -14 },
          show: { opacity: 1, x: 0, transition: { duration: 0.6, ease: EASE } },
        }}
      >
        {children}
      </motion.span>
    </motion.p>
  )
}

// Words slide up out of a mask, one after another. `accent` words get the outline style.
export function MaskTitle({ as: Tag = 'h2', words, accentWords = [], className = '', id }) {
  const gentle = useReducedMotion()
  const MotionTag = motion[Tag]
  const all = [
    ...words.split(/\s+/).filter(Boolean).map((w) => ({ w, accent: false })),
    ...accentWords.flatMap((a) => a.split(/\s+/).filter(Boolean).map((w) => ({ w, accent: true }))),
  ]
  return (
    <MotionTag
      id={id}
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={VIEWPORT}
      transition={{ staggerChildren: 0.09, delayChildren: 0.1 }}
    >
      {all.map(({ w, accent }, i) => (
        <span key={i}>
          <span className="inline-block overflow-hidden pb-[0.14em] -mb-[0.14em] align-bottom">
            <motion.span
              className={`inline-block ${accent ? 'text-stroke-acid' : ''}`}
              variants={{
                hidden: gentle ? { opacity: 0 } : { y: '115%', rotate: 3, opacity: 0 },
                show: { y: 0, rotate: 0, opacity: 1, transition: { duration: gentle ? 0.4 : 0.85, ease: EASE } },
              }}
            >
              {w}
            </motion.span>
          </span>
          {i < all.length - 1 ? ' ' : ''}
        </span>
      ))}
    </MotionTag>
  )
}
