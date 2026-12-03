"use client"

import Image from "next/image"
import Link from "next/link"
import { useEffect, useState } from "react"
import { ArrowUpRight, ChevronRight, Ear, Lock, Scale } from "lucide-react"
import { motion, useReducedMotion } from "motion/react"
import { Eyebrow } from "@/components/eyebrow"
import { TextReveal } from "@/components/ui/text-reveal"
import type { HeroImage } from "@/lib/hero-images"
import { btn } from "@/lib/styles"
import { cn } from "@/lib/utils"

type HeroLink = { text: string; href: string }

export type PageHeroProps = {
  eyebrow: string
  title: string
  /** Optional second line, rendered in gold italics. */
  accent?: string
  description: string
  primary?: HeroLink
  secondary?: HeroLink
  images: HeroImage[]
  /** "home" is taller; "page" is the compact inner-page hero. */
  variant?: "home" | "page"
  /** Breadcrumb label for inner pages. */
  crumb?: string
  /** Rotation interval in ms. */
  interval?: number
}

const EASE = [0.23, 1, 0.32, 1] as const
const heights = {
  home: "min-h-[560px] lg:h-[clamp(500px,calc(100svh-12.75rem),760px)]",
  page: "min-h-[440px] lg:h-[560px]",
}

const assurances = [
  { icon: Lock, text: "Confidential" },
  { icon: Ear, text: "Careful Listening" },
  { icon: Scale, text: "Considered Counsel" },
]

function HeroButton({ link, kind }: { link: HeroLink; kind: "gold" | "outline" }) {
  const cls = cn(btn[kind], "group w-full sm:w-auto")
  const inner = (
    <>
      {link.text}
      <ArrowUpRight
        size={16}
        className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
      />
    </>
  )
  const external = /^(https?:|tel:|mailto:)/.test(link.href)
  return external ? (
    <a
      className={cls}
      href={link.href}
      {...(link.href.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})}
    >
      {inner}
    </a>
  ) : (
    <Link className={cls} href={link.href}>
      {inner}
    </Link>
  )
}

export function PageHero({
  eyebrow,
  title,
  accent,
  description,
  primary = { text: "Contact Our Office", href: "/contact" },
  secondary,
  images,
  variant = "page",
  crumb,
  interval = 6000,
}: PageHeroProps) {
  const reduced = Boolean(useReducedMotion())
  const [active, setActive] = useState(0)

  useEffect(() => {
    if (reduced || images.length < 2) return
    const id = setInterval(() => {
      if (!document.hidden) setActive((i) => (i + 1) % images.length)
    }, interval)
    return () => clearInterval(id)
  }, [reduced, images.length, interval])

  return (
    <section
      className={cn(
        "relative isolate overflow-hidden bg-navy text-white",
        heights[variant],
      )}
    >
      {/* Image stack: full-bleed on mobile, right 58% on desktop */}
      <div className="absolute inset-0 -z-20 lg:left-[42%]">
        {images.map((image, i) => {
          const on = i === active
          return (
            <motion.div
              key={image.src}
              aria-hidden={!on}
              className="absolute inset-0"
              initial={false}
              animate={{ opacity: on ? 1 : 0 }}
              transition={{ duration: reduced ? 0 : 1.4, ease: "easeInOut" }}
            >
              <motion.div
                className="absolute inset-0"
                initial={false}
                animate={{ scale: on && !reduced ? 1.09 : 1 }}
                transition={
                  on
                    ? { duration: (interval / 1000) * 1.6, ease: "linear" }
                    : { duration: 0, delay: 1.5 }
                }
              >
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  priority={i === 0}
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  className="object-cover"
                  style={{ objectPosition: image.position ?? "center" }}
                />
              </motion.div>
            </motion.div>
          )
        })}
      </div>

      {/* Layered blending: darkening, atmospheric blue glow, and navy fade into the text side */}
      <div className="absolute inset-0 -z-10 bg-navy/45 lg:bg-navy/20" />
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(7,28,59,.55)_0%,rgba(7,28,59,.75)_100%)] lg:hidden" />
      <div className="absolute inset-0 -z-10 hidden bg-[linear-gradient(90deg,#071C3B_0%,#071C3B_38%,rgba(7,28,59,.94)_44%,rgba(10,40,84,.62)_54%,rgba(10,40,84,.22)_68%,rgba(7,28,59,.1)_100%)] lg:block" />
      <div className="absolute inset-0 -z-10 hidden bg-[radial-gradient(ellipse_38%_70%_at_44%_50%,rgba(40,100,190,.38),transparent_70%)] lg:block" />
      <div className="absolute inset-x-0 bottom-0 -z-10 h-1/3 bg-gradient-to-t from-navy/80 to-transparent" />
      <span className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-gold/0 via-gold/60 to-gold/0" />

      <div className="mx-auto flex h-full max-w-7xl items-center px-5 py-12 sm:px-8 lg:px-12 lg:py-0">
        <div
          className={cn(
            "w-full lg:w-[46%]",
            variant === "home" ? "lg:max-w-xl" : "lg:max-w-lg",
          )}
        >
          {crumb && (
            <nav
              aria-label="Breadcrumb"
              className="mb-5 flex items-center gap-2 text-xs text-slate-300"
            >
              <Link href="/" className="hover:text-gold">
                Home
              </Link>
              <ChevronRight size={12} />
              <span className="text-gold-light">{crumb}</span>
            </nav>
          )}
          <motion.div
            initial={reduced ? false : { opacity: 0, x: -12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, ease: EASE }}
          >
            <Eyebrow light>{eyebrow}</Eyebrow>
          </motion.div>
          <h1
            className={cn(
              "mt-4 font-serif leading-[1.04] tracking-tight",
              variant === "home"
                ? "text-[3.25rem] sm:text-7xl lg:text-[4.5rem] xl:text-[5.25rem]"
                : "text-4xl sm:text-5xl lg:text-[3.4rem]",
            )}
          >
            <TextReveal text={title} startOnView={false} className="block" />
            {accent && (
              <TextReveal
                text={accent}
                startOnView={false}
                className="block text-gold italic"
              />
            )}
          </h1>
          <motion.div
            initial={reduced ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: EASE, delay: 0.45 }}
          >
            <span className="mt-5 block h-px w-14 bg-gold" />
            <p className="mt-5 max-w-md text-base leading-relaxed text-slate-200">
              {description}
            </p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <HeroButton link={primary} kind="gold" />
              {secondary && <HeroButton link={secondary} kind="outline" />}
            </div>
            {variant === "home" && (
              <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 border-t border-white/15 pt-5 text-xs text-slate-300">
                {assurances.map(({ icon: Icon, text }) => (
                  <li key={text} className="flex items-center gap-2">
                    <Icon size={15} className="text-gold" strokeWidth={1.5} />
                    {text}
                  </li>
                ))}
              </ul>
            )}
          </motion.div>
        </div>
      </div>

      {variant === "home" && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute top-8 right-8 bottom-14 left-[56%] hidden border border-gold/35 lg:block"
        />
      )}

      {images.length > 1 && (
        <div
          className="absolute right-5 bottom-5 flex items-center gap-2 sm:right-8 lg:right-12"
          role="tablist"
          aria-label="Hero images"
        >
          {images.map((image, i) => (
            <button
              key={image.src}
              type="button"
              role="tab"
              aria-selected={i === active}
              aria-label={`Show image ${i + 1}`}
              onClick={() => setActive(i)}
              className="group flex h-6 items-center"
            >
              <span
                className={cn(
                  "block h-0.5 transition-all duration-500",
                  i === active
                    ? "w-8 bg-gold"
                    : "w-4 bg-white/40 group-hover:bg-white/70",
                )}
              />
            </button>
          ))}
        </div>
      )}
    </section>
  )
}
