import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion'

// Soft 3D tilt toward the cursor (mouse only). Wrap a card; it does nothing on touch / reduced motion.
export default function Tilt({ children, className = '', max = 5 }) {
  const gentle = useReducedMotion()
  const rx = useMotionValue(0)
  const ry = useMotionValue(0)
  const spring = { stiffness: 180, damping: 18, mass: 0.6 }
  const rotateX = useSpring(rx, spring)
  const rotateY = useSpring(ry, spring)

  if (gentle) return <div className={className}>{children}</div>

  const move = (event) => {
    if (event.pointerType !== 'mouse') return
    const box = event.currentTarget.getBoundingClientRect()
    const px = (event.clientX - box.left) / box.width - 0.5
    const py = (event.clientY - box.top) / box.height - 0.5
    ry.set(px * max * 2)
    rx.set(-py * max * 2)
  }
  const leave = () => { rx.set(0); ry.set(0) }

  return (
    <motion.div
      onPointerMove={move}
      onPointerLeave={leave}
      style={{ rotateX, rotateY, transformPerspective: 1000 }}
      className={className}
    >
      {children}
    </motion.div>
  )
}
