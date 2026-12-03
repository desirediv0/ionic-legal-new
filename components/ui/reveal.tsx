"use client"

import { useRef } from "react"
import { motion, useInView, useReducedMotion } from "motion/react"

const EASE = [0.23, 1, 0.32, 1] as const

/** Lightweight scroll reveal (opacity + translate only). Respects prefers-reduced-motion. */
export function Reveal({
  children,
  delay = 0,
  y = 18,
  className,
}: {
  children: React.ReactNode
  delay?: number
  y?: number
  className?: string
}) {
  const reduced = useReducedMotion()
  return (
    <motion.div
      className={className}
      initial={reduced ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6, ease: EASE, delay }}
    >
      {children}
    </motion.div>
  )
}

/** Image wrapper that unveils with a clip-path wipe once in view. */
export function ImageReveal({
  children,
  className,
  delay = 0,
}: {
  children: React.ReactNode
  className?: string
  delay?: number
}) {
  const reduced = useReducedMotion()
  const ref = useRef<HTMLDivElement>(null)
  // Observe the unclipped wrapper: a fully clipped element never reports as intersecting.
  const inView = useInView(ref, { once: true, amount: 0.15 })
  return (
    <div ref={ref} className={className}>
      <motion.div
        initial={reduced ? false : { clipPath: "inset(0 0 100% 0)" }}
        animate={inView || reduced ? { clipPath: "inset(0 0 0% 0)" } : undefined}
        transition={{ duration: 0.9, ease: EASE, delay }}
      >
        {children}
      </motion.div>
    </div>
  )
}
