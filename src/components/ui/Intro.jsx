import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { useLanguage } from '../../i18n/LanguageContext'

const seenKey = 'portfolio-intro-seen'
const ease = [0.21, 0.65, 0.36, 1]

function shouldShowIntro() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false
  if (window.location.hash && window.location.hash !== '#top') return false

  try {
    return sessionStorage.getItem(seenKey) !== '1'
  } catch {
    return true
  }
}

export default function Intro() {
  const reduce = useReducedMotion()
  const { t } = useLanguage()
  const [show, setShow] = useState(shouldShowIntro)

  useEffect(() => {
    if (!show || reduce) return

    try {
      sessionStorage.setItem(seenKey, '1')
    } catch {
      // Animation still works when browser storage is unavailable.
    }

    const timer = window.setTimeout(() => setShow(false), 680)
    const dismiss = () => setShow(false)
    window.addEventListener('focusin', dismiss, { once: true })
    return () => {
      window.clearTimeout(timer)
      window.removeEventListener('focusin', dismiss)
    }
  }, [show, reduce])

  if (reduce) return null

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          key="intro"
          initial={false}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.32, ease }}
          className="pointer-events-none fixed inset-0 z-[100] flex flex-col items-center justify-center bg-black"
          aria-hidden="true"
        >
          <div className="overflow-hidden px-4 py-1">
            <motion.div
              dir="ltr"
              initial={{ opacity: 0, y: '70%' }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.48, ease }}
              className="whitespace-nowrap font-display text-[clamp(1.4rem,6.5vw,5.5rem)] font-extrabold leading-none tracking-tight text-[#f2f2ec]"
            >
              NASSER GAMAL
            </motion.div>
          </div>

          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ delay: 0.14, duration: 0.36, ease }}
            className="mt-5 h-0.5 w-40 origin-center bg-[#a3e635] md:w-56"
          />

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.28, ease }}
            className="mt-4 px-4 text-center font-mono text-[10px] uppercase tracking-[0.18em] text-[#a7a7af] sm:text-[11px] sm:tracking-[0.36em]"
          >
            {t('AI Engineer')} <span className="text-[#a3e635]">×</span> {t('Product Builder')}
          </motion.p>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
