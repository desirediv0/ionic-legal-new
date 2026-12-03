"use client"

// Adapted from the 21st.dev "Accordion" component (ddoemonn): accessible, spring-animated,
// keyboard navigable, auto-measured panel height. Restyled for the Ionic Legal brand.
import {
  useCallback,
  useEffect,
  useId,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from "react"
import { motion, useReducedMotion } from "motion/react"

const EASE = [0.23, 1, 0.32, 1] as const
const DISCLOSE = { type: "spring", stiffness: 480, damping: 40, mass: 0.6 } as const
const CHEVRON = { type: "spring", stiffness: 700, damping: 46, mass: 0.5 } as const

const useIsoLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect
type Inertable = HTMLElement & { inert?: boolean }

function useAutoHeight() {
  const ref = useRef<HTMLDivElement>(null)
  const [height, setHeight] = useState(0)
  const [ready, setReady] = useState(false)
  useIsoLayoutEffect(() => {
    const el = ref.current
    if (!el) return
    const read = () => {
      const next = el.getBoundingClientRect().height
      setHeight((prev) => (Math.abs(prev - next) < 0.5 ? prev : next))
    }
    read()
    setReady(true)
    const observer = new ResizeObserver(read)
    observer.observe(el)
    return () => observer.disconnect()
  }, [])
  return { ref, height, ready }
}

export type AccordionItem = {
  id: string
  title: React.ReactNode
  content: React.ReactNode
}

export function Accordion({
  items,
  defaultOpen = [],
  className = "",
}: {
  items: readonly AccordionItem[]
  defaultOpen?: readonly string[]
  className?: string
}) {
  const base = useId()
  const reduced = Boolean(useReducedMotion())
  const [open, setOpen] = useState<string[]>(defaultOpen.slice(0, 1))
  const headers = useRef(new Map<string, HTMLButtonElement>())
  const order = useMemo(() => items.map((i) => i.id), [items])

  const toggle = useCallback(
    (id: string) => setOpen((o) => (o.includes(id) ? [] : [id])),
    [],
  )
  const move = useCallback(
    (id: string, delta: number, edge?: "first" | "last") => {
      const at = order.indexOf(id)
      const next =
        edge === "first"
          ? 0
          : edge === "last"
            ? order.length - 1
            : (at + delta + order.length) % order.length
      headers.current.get(order[next])?.focus()
    },
    [order],
  )

  return (
    <div className={`divide-y divide-line border border-line bg-white ${className}`}>
      {items.map((item) => (
        <Row
          key={item.id}
          item={item}
          isOpen={open.includes(item.id)}
          reduced={reduced}
          headerId={`${base}-h-${item.id}`}
          panelId={`${base}-p-${item.id}`}
          onToggle={() => toggle(item.id)}
          onKey={(e) => {
            const map: Record<string, () => void> = {
              ArrowDown: () => move(item.id, 1),
              ArrowUp: () => move(item.id, -1),
              Home: () => move(item.id, 0, "first"),
              End: () => move(item.id, 0, "last"),
            }
            if (map[e.key]) {
              e.preventDefault()
              map[e.key]()
            }
          }}
          register={(node) => {
            if (node) headers.current.set(item.id, node)
            else headers.current.delete(item.id)
          }}
        />
      ))}
    </div>
  )
}

function Row({
  item,
  isOpen,
  reduced,
  headerId,
  panelId,
  onToggle,
  onKey,
  register,
}: {
  item: AccordionItem
  isOpen: boolean
  reduced: boolean
  headerId: string
  panelId: string
  onToggle: () => void
  onKey: (e: React.KeyboardEvent) => void
  register: (n: HTMLButtonElement | null) => void
}) {
  const { ref, height, ready } = useAutoHeight()

  useEffect(() => {
    const el = ref.current as Inertable | null
    if (!el) return
    el.inert = !isOpen
    return () => {
      el.inert = false
    }
  }, [ref, isOpen])

  return (
    <div
      className={isOpen ? "border-l-2 border-l-gold" : "border-l-2 border-l-transparent"}
    >
      <h3>
        <button
          id={headerId}
          ref={register}
          type="button"
          onClick={onToggle}
          onKeyDown={onKey}
          aria-expanded={isOpen}
          aria-controls={panelId}
          className="flex w-full items-center gap-4 px-4 py-4 text-left transition-colors hover:bg-paper focus-visible:bg-paper focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-gold sm:px-6"
        >
          <span className="flex-1 font-serif text-lg leading-snug font-medium text-navy sm:text-xl">
            {item.title}
          </span>
          <motion.svg
            width="16"
            height="16"
            viewBox="0 0 256 256"
            fill="none"
            aria-hidden="true"
            className="shrink-0 text-gold-dark"
            initial={false}
            animate={{ rotate: isOpen ? 180 : 0 }}
            transition={reduced ? { duration: 0 } : CHEVRON}
          >
            <path
              d="M208 96l-80 80-80-80"
              stroke="currentColor"
              strokeWidth="16"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </motion.svg>
        </button>
      </h3>
      <motion.div
        initial={false}
        animate={ready ? { height: isOpen ? height : 0 } : {}}
        transition={reduced ? { duration: 0 } : DISCLOSE}
        style={{ overflow: "hidden", height: ready ? undefined : isOpen ? "auto" : 0 }}
      >
        <div id={panelId} role="region" aria-labelledby={headerId} ref={ref}>
          <motion.div
            initial={false}
            animate={{ opacity: isOpen ? 1 : 0 }}
            transition={reduced ? { duration: 0 } : { duration: 0.18, ease: EASE }}
            className="px-4 pb-5 text-[15px] leading-[1.8] text-slate-600 sm:px-6"
          >
            {item.content}
          </motion.div>
        </div>
      </motion.div>
    </div>
  )
}
