"use client"

// Adapted from the 21st.dev "Text Reveal" component (ddoemonn).
import { Fragment, useMemo, useRef } from "react"
import { motion, useInView, useReducedMotion } from "motion/react"

const EASE = [0.23, 1, 0.32, 1] as const
const DURATION = 0.6
const HIDDEN = { opacity: 0, y: 10, filter: "blur(8px)" } as const
const SHOWN = { opacity: 1, y: 0, filter: "blur(0px)" } as const

export type TextRevealProps = {
  text: string
  stagger?: number
  maxDuration?: number
  startOnView?: boolean
  once?: boolean
  amount?: number
  className?: string
}

export function TextReveal({
  text,
  stagger = 0.07,
  maxDuration = 1.4,
  startOnView = true,
  once = true,
  amount = 0.35,
  className = "",
}: TextRevealProps) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once, amount })
  const reduced = Boolean(useReducedMotion())

  const { words, step } = useMemo(() => {
    const list = text.trim().split(/\s+/)
    const span = Math.max(0, maxDuration - DURATION)
    return {
      words: list,
      step: list.length > 1 ? Math.min(stagger, span / (list.length - 1)) : 0,
    }
  }, [text, stagger, maxDuration])

  const started = !startOnView || inView

  return (
    <span ref={ref} className={className}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {words.map((word, i) => (
          <Fragment key={`${word}-${i}`}>
            {i > 0 ? " " : null}
            <motion.span
              className="inline-block align-baseline whitespace-nowrap"
              initial={reduced ? false : HIDDEN}
              animate={started ? SHOWN : HIDDEN}
              transition={
                reduced
                  ? { duration: 0 }
                  : { duration: DURATION, ease: EASE, delay: started ? i * step : 0 }
              }
            >
              {word}
            </motion.span>
          </Fragment>
        ))}
      </span>
    </span>
  )
}
