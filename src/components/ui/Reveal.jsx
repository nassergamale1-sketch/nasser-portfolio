import { motion, useReducedMotion } from 'framer-motion'
import { DURATION, EASE, VIEWPORT } from '../../lib/motion'

// The single scroll-reveal used everywhere: rise + sharpen from a soft blur.
// Any per-section initial/whileInView/transition overrides are ignored on purpose
// so every block on the site moves with the same timing and easing.
// Pass `delay` (seconds) to stagger siblings.
export default function Reveal({
  children,
  delay = 0,
  distance = 44,
  x = 0,
  className = '',
  initial: _initial,
  whileInView: _whileInView,
  viewport: _viewport,
  transition,
  y: _y,
  ...rest
}) {
  const gentle = useReducedMotion()
  const wait = delay || transition?.delay || 0
  return (
    <motion.div
      className={className}
      initial={gentle ? { opacity: 0, y: 12 } : { opacity: 0, y: distance, x, scale: 0.975, filter: 'blur(10px)' }}
      whileInView={gentle ? { opacity: 1, y: 0 } : { opacity: 1, y: 0, x: 0, scale: 1, filter: 'blur(0px)' }}
      viewport={VIEWPORT}
      transition={{ duration: gentle ? 0.5 : DURATION, delay: wait, ease: EASE }}
      {...rest}
    >
      {children}
    </motion.div>
  )
}
