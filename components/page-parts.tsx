import { Children } from "react"
import Link from "next/link"
import { ArrowUpRight, Mail, Phone } from "lucide-react"
import type { LucideIcon } from "lucide-react"
import { Eyebrow } from "@/components/eyebrow"
import { emails, phone, practices } from "@/lib/practices"
import { btn } from "@/lib/styles"
import { cn } from "@/lib/utils"

type Tone = "white" | "paper" | "navy"

const tones: Record<Tone, string> = {
  white: "bg-white",
  paper: "bg-paper",
  navy: "bg-navy text-white",
}

export function Section({
  tone = "white",
  children,
  className,
  id,
  split,
}: {
  tone?: Tone
  children: React.ReactNode
  className?: string
  id?: string
  /** Two-column layout: heading (first child) on the left, content on the right. */
  split?: boolean
}) {
  if (split) {
    const [heading, ...rest] = Children.toArray(children)
    return (
      <section
        id={id}
        className={cn(tones[tone], "px-5 py-7 sm:px-8 sm:py-9 lg:px-12 lg:py-11")}
      >
        <div
          className={cn(
            "mx-auto grid max-w-6xl gap-x-16 lg:grid-cols-[5fr_7fr]",
            className,
          )}
        >
          <div className="lg:sticky lg:top-28 lg:self-start">{heading}</div>
          <div>{rest}</div>
        </div>
      </section>
    )
  }
  return (
    <section
      id={id}
      className={cn(tones[tone], "px-5 py-7 sm:px-8 sm:py-9 lg:px-12 lg:py-11")}
    >
      <div className={cn("mx-auto max-w-6xl", className)}>{children}</div>
    </section>
  )
}

export function SectionHeading({
  eyebrow,
  title,
  accent,
  light,
  className,
}: {
  eyebrow: string
  title: string
  accent?: string
  light?: boolean
  className?: string
}) {
  return (
    <div className={cn("mb-5 max-w-3xl sm:mb-6", className)}>
      <Eyebrow light={light}>{eyebrow}</Eyebrow>
      <h2
        className={cn(
          "mt-3 font-serif text-3xl leading-tight tracking-tight sm:text-4xl lg:text-[2.6rem]",
          light ? "text-white" : "text-navy",
        )}
      >
        {title} {accent && <em className="text-gold">{accent}</em>}
      </h2>
      <span className="mt-4 block h-px w-12 bg-gold" />
    </div>
  )
}

export function Prose({
  children,
  light,
  className,
}: {
  children: React.ReactNode
  light?: boolean
  className?: string
}) {
  return (
    <div
      className={cn(
        "max-w-3xl space-y-4 text-[15px] leading-[1.85]",
        light ? "text-slate-200" : "text-[#4f4f4f]",
        className,
      )}
    >
      {children}
    </div>
  )
}

export function PullQuote({
  children,
  light,
}: {
  children: React.ReactNode
  light?: boolean
}) {
  return (
    <blockquote
      className={cn(
        "my-6 max-w-3xl border-l-2 border-gold py-1 pl-5 font-serif text-xl leading-snug italic sm:text-2xl",
        light ? "text-white" : "text-navy",
      )}
    >
      {children}
    </blockquote>
  )
}

export function FeatureCard({
  icon: Icon,
  title,
  children,
  index,
}: {
  icon: LucideIcon
  title: string
  children?: React.ReactNode
  index: number
}) {
  return (
    <article className="group relative flex flex-col border border-line bg-white p-6 transition duration-300 hover:-translate-y-1 hover:border-gold hover:shadow-xl hover:shadow-navy/10">
      <span className="absolute inset-x-0 top-0 h-0.5 origin-left scale-x-0 bg-gold transition-transform duration-300 group-hover:scale-x-100" />
      <div className="flex items-center justify-between text-gold-dark">
        <Icon size={28} strokeWidth={1.3} />
        <span className="text-[10px] tracking-[0.14em] text-slate-400">
          {String(index + 1).padStart(2, "0")}
        </span>
      </div>
      <h3 className="mt-4 font-serif text-xl leading-tight font-medium text-navy sm:text-2xl">
        {title}
      </h3>
      {children && (
        <p className="mt-3 text-sm leading-relaxed text-slate-600">{children}</p>
      )}
    </article>
  )
}

export function CardGrid({
  children,
  cols = 3,
}: {
  children: React.ReactNode
  cols?: 2 | 3
}) {
  return (
    <div
      className={cn("grid gap-4 sm:grid-cols-2 sm:gap-5", cols === 3 && "lg:grid-cols-3")}
    >
      {children}
    </div>
  )
}

export function Timeline({
  steps,
  light,
}: {
  steps: { title: string; body: string }[]
  light?: boolean
}) {
  return (
    <ol className="relative max-w-3xl space-y-7 pl-12 sm:pl-16">
      <span
        className={cn(
          "absolute top-2 bottom-2 left-[18px] w-px sm:left-[22px]",
          light ? "bg-white/30" : "bg-gold/50",
        )}
      />
      {steps.map((step, i) => (
        <li key={step.title} className="relative">
          <span className="absolute top-0 -left-12 flex size-9 items-center justify-center bg-gold font-serif text-lg font-semibold text-navy sm:-left-16 sm:size-11">
            {i + 1}
          </span>
          <h3
            className={cn(
              "font-serif text-2xl font-medium sm:text-3xl",
              light ? "text-white" : "text-navy",
            )}
          >
            {step.title}
          </h3>
          <p
            className={cn(
              "mt-2 text-[15px] leading-loose",
              light ? "text-slate-200" : "text-[#4f4f4f]",
            )}
          >
            {step.body}
          </p>
        </li>
      ))}
    </ol>
  )
}

export function RelatedPractices({ current }: { current: string }) {
  const related = practices.filter((p) => p.slug !== current).slice(0, 3)
  return (
    <Section tone="paper">
      <SectionHeading
        eyebrow="Related practice areas"
        title="Explore"
        accent="further."
      />
      <div className="grid gap-5 md:grid-cols-3">
        {related.map((p) => (
          <Link
            key={p.slug}
            href={p.href}
            className="group flex flex-col border border-line bg-white p-6 transition hover:border-gold hover:shadow-lg hover:shadow-navy/10"
          >
            <h3 className="font-serif text-2xl leading-tight text-navy">{p.short}</h3>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">{p.description}</p>
            <span className="mt-5 inline-flex items-center gap-2 text-xs font-medium text-navy group-hover:text-gold-dark">
              Learn More <ArrowUpRight size={14} />
            </span>
          </Link>
        ))}
      </div>
    </Section>
  )
}

export function ContactCta({
  eyebrow = "A conversation can bring clarity",
  title = "Facing a Legal Challenge?",
  accent = "Let Us Help You Find Clarity.",
}: {
  eyebrow?: string
  title?: string
  accent?: string
}) {
  return (
    <section className="relative overflow-hidden bg-navy px-5 py-8 text-center text-white sm:py-10">
      <span className="absolute inset-x-0 top-0 h-px bg-gold" />
      <div className="mx-auto flex max-w-3xl flex-col items-center">
        <Eyebrow light className="justify-center">
          {eyebrow}
        </Eyebrow>
        <h2 className="mt-4 mb-6 font-serif text-3xl leading-tight tracking-tight sm:text-4xl lg:text-5xl">
          {title} <em className="text-gold">{accent}</em>
        </h2>
        <div className="flex w-full flex-col justify-center gap-3 sm:w-auto sm:flex-row">
          <a className={btn.gold} href={phone.href}>
            <Phone size={15} /> Call Now
          </a>
          <Link className={btn.outline} href="/contact">
            Contact Us <ArrowUpRight size={15} />
          </Link>
        </div>
        <a
          href={`mailto:${emails[0]}`}
          className="mt-6 inline-flex items-center gap-2 text-sm text-slate-300 hover:text-gold"
        >
          <Mail size={14} /> {emails[0]}
        </a>
      </div>
    </section>
  )
}
