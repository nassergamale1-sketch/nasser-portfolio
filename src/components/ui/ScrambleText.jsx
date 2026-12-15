import { useEffect, useRef, useState } from 'react'

const duration = 620
const shuffleInterval = 54
const isLetterOrNumber = /^[\p{L}\p{N}]/u
const latin = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'
const arabic = 'ابتثجحخدذرزسشصضطظعغفقكلمنهوي'
const digits = '0123456789'
const segmenter = typeof Intl.Segmenter === 'function' ? new Intl.Segmenter() : null

function scrambleCharacter(character) {
  let alphabet
  if (/^\p{Script=Arabic}/u.test(character)) alphabet = arabic
  else if (/^\p{L}/u.test(character)) alphabet = character === character.toLowerCase() ? latin.toLowerCase() : latin
  else if (/^\p{N}/u.test(character)) alphabet = digits
  else return character

  return alphabet[Math.floor(Math.random() * alphabet.length)]
}

export default function ScrambleText({ children: text }) {
  const label = useRef(null)
  const original = useRef(null)
  const [scrambled, setScrambled] = useState(null)

  useEffect(() => {
    const control = label.current.closest('a, button')
    if (!control) return
    const trigger = label.current.closest('[data-scramble-trigger]') ?? control

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
    const characters = segmenter
      ? Array.from(segmenter.segment(text), ({ segment }) => segment)
      : Array.from(text)
    const characterCount = characters.filter((character) => isLetterOrNumber.test(character)).length
    if (characterCount < 2) return

    let frame
    const reset = () => {
      cancelAnimationFrame(frame)
      setScrambled(null)
    }

    const start = (event) => {
      if (event.pointerType === 'touch' || reducedMotion.matches || control.disabled) return
      reset()
      const startedAt = performance.now()
      let lastFrame = -Infinity
      const roll = !/\p{Script=Arabic}/u.test(text)
      const origin = label.current.getBoundingClientRect()
      const range = document.createRange()
      const source = original.current.firstChild
      let offset = 0
      const positions = roll && source ? characters.map((character) => {
        range.setStart(source, offset)
        offset += character.length
        range.setEnd(source, offset)
        const rect = range.getBoundingClientRect()
        return { left: rect.left - origin.left, top: rect.top - origin.top }
      }) : null

      const animate = (now) => {
        const elapsed = now - startedAt
        if (elapsed >= duration) {
          reset()
          return
        }

        if (elapsed - lastFrame >= shuffleInterval) {
          const progress = Math.max(0, (elapsed - 45) / (duration - 45))
          const revealed = Math.floor((1 - (1 - progress) ** 1.35) * characterCount)
          let index = 0
          const glyphs = characters.map((character) => {
            const changing = isLetterOrNumber.test(character) && index++ >= revealed
            return { character: changing ? scrambleCharacter(character) : character, changing }
          })
          setScrambled({ text, positions, glyphs, step: Math.floor(elapsed / shuffleInterval) })
          lastFrame = elapsed
        }

        frame = requestAnimationFrame(animate)
      }

      animate(startedAt)
    }

    trigger.addEventListener('pointerenter', start)
    reducedMotion.addEventListener('change', reset)
    return () => {
      cancelAnimationFrame(frame)
      trigger.removeEventListener('pointerenter', start)
      reducedMotion.removeEventListener('change', reset)
    }
  }, [text])

  const active = scrambled?.text === text ? scrambled : null

  return (
    <span ref={label} className="relative inline-block min-w-0">
      <span ref={original} className={active ? 'opacity-0' : undefined}>{text}</span>
      {active && (
        <span aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-clip select-none">
          {active.positions
            ? active.glyphs.map(({ character, changing }, index) => (
              character.trim() && (
                <span
                  key={index}
                  className="absolute flex items-center whitespace-pre transition-transform duration-100 ease-out"
                  style={{
                    ...active.positions[index],
                    height: '1em',
                    transform: changing
                      ? `translateY(${(index + active.step) % 2 ? 28 : -28}%)`
                      : 'translateY(0)',
                  }}
                >
                  {character}
                </span>
              )
            ))
            : active.glyphs.map(({ character }) => character).join('')}
        </span>
      )}
    </span>
  )
}
