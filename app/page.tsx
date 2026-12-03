import Image from "next/image"
import Link from "next/link"
import {
  ArrowUpRight,
  Compass,
  Ear,
  FileSearch,
  FileText,
  Globe2,
  HeartHandshake,
  Landmark,
  Lock,
  Phone,
  Scale,
  ShieldCheck,
  Users,
} from "lucide-react"
import { Eyebrow } from "@/components/eyebrow"
import { Accordion } from "@/components/ui/accordion"
import { ImageReveal, Reveal } from "@/components/ui/reveal"
import { PageHero } from "@/components/page-hero"
import { heroImages } from "@/lib/hero-images"
import { pageMetadata } from "@/lib/metadata"
import { phone, practices } from "@/lib/practices"
import { btn } from "@/lib/styles"
import { cn } from "@/lib/utils"

export const metadata = pageMetadata(
  "Ionic Legal | Your Legal Partner, Always",
  "Thoughtful legal guidance, strategic representation and trusted resolution across family, criminal, commercial and dispute resolution matters.",
  "/",
)

const pad = "px-5 py-7 sm:px-8 sm:py-9 lg:px-12 lg:py-11"
const h2 =
  "mt-3 font-serif text-3xl leading-tight tracking-tight sm:text-4xl lg:text-[2.6rem]"

const icons = [HeartHandshake, Scale, Globe2, FileText, ShieldCheck, Landmark]

const steps = [
  {
    icon: Ear,
    title: "Listen & Understand",
    text: "Understanding the facts, concerns and objectives behind each matter.",
  },
  {
    icon: FileSearch,
    title: "Assess & Analyse",
    text: "Carefully reviewing relevant information and available legal options.",
  },
  {
    icon: Compass,
    title: "Strategise & Represent",
    text: "Developing an appropriate legal approach based on the circumstances.",
  },
  {
    icon: HeartHandshake,
    title: "Resolve & Guide",
    text: "Helping clients understand the available paths towards resolution.",
  },
]

const reasons = [
  {
    icon: Scale,
    title: "Professional Integrity",
    text: "Every matter is handled with honesty, care and respect for the process.",
  },
  {
    icon: Lock,
    title: "Confidential & Discreet Approach",
    text: "Sensitive matters are treated with the privacy they deserve.",
  },
  {
    icon: Compass,
    title: "Thoughtful Legal Strategy",
    text: "Preparation and clear reasoning guide each step we recommend.",
  },
  {
    icon: Users,
    title: "Client-Focused Representation",
    text: "Clear communication, so clients understand their options at each stage.",
  },
  {
    icon: HeartHandshake,
    title: "Practical Dispute Resolution",
    text: "Where possible, we help parties reach workable, sustainable outcomes.",
  },
]

const expertise = [
  {
    title: "Family and Matrimonial Matters",
    text: "Divorce, maintenance, custody, domestic abuse concerns, family property and guardianship — approached with care and discretion.",
    ...pick(0),
  },
  {
    title: "Criminal Defense",
    text: "Bail, white-collar allegations, quashing of FIRs, trial advocacy and appeals, grounded in procedural integrity and the facts.",
    ...pick(1),
  },
  {
    title: "Commercial and International Contracts",
    text: "NDAs, supply, service, manufacturing, software and IP agreements drafted and reviewed in their business context.",
    ...pick(2),
  },
  {
    title: "Cheque Dishonour Matters",
    text: "Representation for complainants and respondents under Section 138 of the Negotiable Instruments Act, 1881.",
    ...pick(3),
  },
  {
    title: "Cyber Fraud",
    text: "Guidance on digital evidence, statutory reporting and legal remedies for fraud conducted through digital channels.",
    ...pick(4),
  },
  {
    title: "Mediation and Arbitration",
    text: "Impartial, private and considered resolution of financial and contractual disputes outside the courtroom.",
    ...pick(5),
  },
]

function pick(i: number) {
  return { href: practices[i].href, image: practices[i].image }
}

const faqs = [
  {
    id: "services",
    title: "What legal services does Ionic Legal provide?",
    content:
      "Ionic Legal advises and represents clients in matrimonial and family disputes, criminal matters, international commercial contracts, cheque dishonour matters, cyber fraud, and mediation and arbitration. Each practice area has its own page with further detail.",
  },
  {
    id: "contact",
    title: "How can I contact Ionic Legal for a consultation?",
    content: (
      <>
        You can call{" "}
        <a className="text-navy underline underline-offset-2" href={phone.href}>
          {phone.display}
        </a>
        , email{" "}
        <a
          className="text-navy underline underline-offset-2"
          href="mailto:ioniclegal@gmail.com"
        >
          ioniclegal@gmail.com
        </a>
        , message us on WhatsApp, or use the{" "}
        <Link className="text-navy underline underline-offset-2" href="/contact">
          contact form
        </Link>
        . Contacting the office does not by itself create an advocate-client relationship.
      </>
    ),
  },
  {
    id: "family",
    title: "Can Ionic Legal assist with matrimonial and family disputes?",
    content:
      "Yes. Support covers divorce and separation, maintenance, child custody and parenting arrangements, domestic abuse concerns, family property and settlements, and guardianship. Applicable laws and procedures depend on the jurisdiction and the facts of each matter.",
  },
  {
    id: "cheque",
    title: "What should I do after receiving a cheque dishonour notice?",
    content:
      "Cheque dishonour matters under Section 138 of the Negotiable Instruments Act, 1881 are strictly time-bound, and the notice generally provides a fifteen-day period for payment. It is advisable to keep all related documents and seek legal guidance promptly rather than ignore the notice.",
  },
  {
    id: "contracts",
    title: "Can Ionic Legal assist with international commercial contracts?",
    content:
      "Yes. We prepare and review international commercial agreements — including confidentiality, supply, service, manufacturing, software, intellectual property, franchise and settlement agreements — with attention to the commercial context and dispute-resolution terms.",
  },
  {
    id: "adr",
    title: "What is the difference between mediation and arbitration?",
    content:
      "Mediation is a collaborative process in which a neutral mediator helps parties communicate and explore a settlement, without the power to impose a decision. Arbitration is a more formal process in which a neutral arbitrator hears evidence and arguments and issues a binding award.",
  },
  {
    id: "cyber",
    title: "How can I seek guidance regarding cyber fraud?",
    content:
      "Speed matters. Preserve logs, messages and transaction records, report the incident through the National Cyber Crime Reporting Portal, and inform the relevant bank or payment provider. You may then seek legal guidance on the remedies available in your circumstances.",
  },
]

export default function HomePage() {
  return (
    <>
      {/* 1. Hero */}
      <PageHero
        variant="home"
        eyebrow="IONIC LEGAL · DWARKA, NEW DELHI"
        title="Your Legal"
        accent="Partner, Always."
        description="Thoughtful legal guidance. Strategic representation. Trusted resolution."
        primary={{ text: "Explore Our Practice", href: "#practice" }}
        secondary={{ text: "Contact Our Office", href: "/contact" }}
        images={heroImages.home}
      />

      <nav aria-label="Practice areas" className="border-b-2 border-gold bg-navy-2">
        <ul className="mx-auto grid max-w-7xl grid-cols-2 gap-px bg-white/10 sm:grid-cols-3 lg:grid-cols-6">
          {practices.map((p, i) => {
            const Icon = icons[i]
            return (
              <li key={p.slug} className="bg-navy-2">
                <Link
                  href={p.href}
                  className="group flex h-full flex-col items-center gap-2 px-3 py-4 text-center text-xs leading-snug text-slate-200 transition-colors hover:bg-navy hover:text-gold-light"
                >
                  <Icon
                    size={22}
                    strokeWidth={1.3}
                    className="text-gold transition-transform group-hover:-translate-y-0.5"
                  />
                  {p.short}
                </Link>
              </li>
            )
          })}
        </ul>
      </nav>

      {/* 2. Introduction */}
      <section className={cn("bg-white", pad)}>
        <div className="mx-auto grid max-w-6xl items-center gap-8 lg:grid-cols-[1fr_1.1fr] lg:gap-14">
          <Reveal className="relative order-2 lg:order-1">
            <div className="relative aspect-[4/3] overflow-hidden">
              <Image
                src="/images/about.jpg"
                alt="Elegant law library with refined wooden desks"
                fill
                sizes="(max-width: 1024px) 100vw, 45vw"
                className="object-cover"
              />
            </div>
            <div className="absolute -bottom-4 left-4 hidden bg-navy px-5 py-3 text-[11px] tracking-[0.18em] text-gold sm:block">
              CARE · DISCRETION · PREPARATION
            </div>
          </Reveal>
          <Reveal className="order-1 lg:order-2">
            <Eyebrow>About Ionic Legal</Eyebrow>
            <h2 className={cn(h2, "text-navy")}>
              Legal Guidance Built on <em className="text-gold">Trust and Integrity</em>
            </h2>
            <span className="mt-4 block h-px w-14 bg-gold" />
            <p className="mt-5 max-w-xl text-[15px] leading-[1.85] text-slate-600">
              At Ionic Legal, we believe that the most effective legal guidance is built
              on careful listening, discretion and thoughtful preparation. We represent
              individuals and organizations navigating complex legal challenges, with
              every matter approached with professional care and attention.
            </p>
            <Link className={cn(btn.dark, "mt-6")} href="/about">
              Learn More About Us <ArrowUpRight size={16} />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* 3. Practice areas */}
      <section id="practice" className={cn("scroll-mt-24 bg-paper", pad)}>
        <div className="mx-auto max-w-7xl">
          <Reveal className="mb-6 max-w-2xl">
            <Eyebrow>Our practice areas</Eyebrow>
            <h2 className={cn(h2, "text-navy")}>
              Comprehensive <em className="text-gold">Legal Services</em>
            </h2>
            <p className="mt-3 text-sm tracking-wide text-slate-600">
              Focused Legal Support. Thoughtful Representation.
            </p>
          </Reveal>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {practices.map((p, i) => {
              const Icon = icons[i]
              return (
                <Reveal key={p.slug} delay={(i % 3) * 0.08} className="h-full">
                  <Link
                    href={p.href}
                    className="group relative flex h-full flex-col overflow-hidden border border-line bg-white p-6 transition duration-300 hover:-translate-y-1 hover:border-gold hover:shadow-xl hover:shadow-navy/10"
                  >
                    <span className="absolute inset-x-0 top-0 h-0.5 origin-left scale-x-0 bg-gold transition-transform duration-300 group-hover:scale-x-100" />
                    <div className="flex items-center justify-between text-gold-dark">
                      <Icon size={28} strokeWidth={1.3} />
                      <span className="text-[10px] tracking-[0.14em] text-slate-400">
                        0{i + 1}
                      </span>
                    </div>
                    <h3 className="mt-4 mb-2 font-serif text-xl leading-tight font-medium text-navy sm:text-2xl">
                      {p.short}
                    </h3>
                    <p className="mb-4 text-sm leading-relaxed text-slate-600">
                      {p.description}
                    </p>
                    <span className="mt-auto inline-flex items-center gap-2 text-xs font-medium text-navy group-hover:text-gold-dark">
                      Explore Service
                      <ArrowUpRight
                        size={15}
                        className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      />
                    </span>
                  </Link>
                </Reveal>
              )
            })}
          </div>
        </div>
      </section>

      {/* 4. Approach */}
      <section className={cn("bg-white", pad)}>
        <div className="mx-auto max-w-6xl">
          <Reveal className="mb-6 max-w-2xl">
            <Eyebrow>Our approach</Eyebrow>
            <h2 className={cn(h2, "text-navy")}>
              A Thoughtful Approach to <em className="text-gold">Every Legal Matter</em>
            </h2>
          </Reveal>
          <ol className="relative grid gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
            <span className="absolute top-6 right-[12%] left-[12%] hidden h-px bg-gold/50 lg:block" />
            {steps.map((s, i) => (
              <li key={s.title}>
                <Reveal delay={i * 0.1}>
                  <div className="relative z-10 flex size-12 items-center justify-center border border-gold bg-white text-gold-dark">
                    <s.icon size={22} strokeWidth={1.4} />
                  </div>
                  <span className="mt-4 block text-[11px] font-semibold tracking-[0.2em] text-gold-dark">
                    STEP 0{i + 1}
                  </span>
                  <h3 className="mt-1 font-serif text-xl font-medium text-navy sm:text-2xl">
                    {s.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{s.text}</p>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 5. Why choose */}
      <section className="relative overflow-hidden bg-navy px-5 py-7 text-white sm:px-8 sm:py-9 lg:px-12 lg:py-11">
        <div className="pointer-events-none absolute -bottom-32 -left-24 size-96 rounded-full bg-gold/10 blur-3xl" />
        <div className="relative mx-auto grid max-w-6xl gap-8 lg:grid-cols-[.8fr_1.4fr] lg:gap-14">
          <Reveal className="lg:sticky lg:top-28 lg:self-start">
            <Eyebrow light>Why choose Ionic Legal</Eyebrow>
            <h2 className={h2}>
              Professionalism in <em className="text-gold">Every Detail</em>
            </h2>
            <span className="mt-4 block h-px w-14 bg-gold" />
          </Reveal>
          <div className="grid gap-px bg-white/15 sm:grid-cols-2">
            {reasons.map((r, i) => (
              <Reveal
                key={r.title}
                delay={i * 0.06}
                className={cn(
                  "bg-navy-2/60 p-6 transition-colors hover:bg-navy-2",
                  i === 0 && "sm:col-span-2",
                )}
              >
                <r.icon className="text-gold" size={26} strokeWidth={1.3} />
                <h3 className="mt-3 font-serif text-xl font-medium sm:text-2xl">
                  {r.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-300">{r.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Expertise (editorial, alternating) */}
      <section className={cn("bg-white", pad)}>
        <div className="mx-auto max-w-6xl">
          <Reveal className="mb-6 max-w-2xl">
            <Eyebrow>Our legal expertise</Eyebrow>
            <h2 className={cn(h2, "text-navy")}>
              Focused Domains, <em className="text-gold">Considered Counsel</em>
            </h2>
          </Reveal>
          <div className="space-y-7 lg:space-y-9">
            {expertise.map((e, i) => (
              <div
                key={e.title}
                className="grid items-center gap-5 md:grid-cols-2 md:gap-10"
              >
                <ImageReveal className={cn(i % 2 === 1 && "md:order-2")}>
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <Image
                      src={e.image}
                      alt={e.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 45vw"
                      className="object-cover transition-transform duration-700 hover:scale-105"
                    />
                  </div>
                </ImageReveal>
                <Reveal>
                  <span className="font-serif text-5xl leading-none text-gold/50">
                    0{i + 1}
                  </span>
                  <h3 className="mt-2 font-serif text-2xl font-medium text-navy sm:text-3xl">
                    {e.title}
                  </h3>
                  <span className="my-3 block h-px w-12 bg-gold" />
                  <p className="max-w-md text-[15px] leading-[1.8] text-slate-600">
                    {e.text}
                  </p>
                  <Link
                    href={e.href}
                    className="mt-4 inline-flex items-center gap-2 border-b border-gold pb-1 text-sm font-medium text-navy hover:text-gold-dark"
                  >
                    Learn More <ArrowUpRight size={15} />
                  </Link>
                </Reveal>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. ADR */}
      <section className="relative isolate overflow-hidden bg-navy text-white">
        <Image
          src="/images/adr.jpg"
          alt="Professionals meeting around a large wooden table"
          fill
          sizes="100vw"
          className="-z-20 object-cover"
        />
        <div className="absolute inset-0 -z-10 bg-navy/90" />
        <div className={cn("mx-auto max-w-6xl", pad)}>
          <Reveal className="max-w-2xl">
            <Eyebrow light>Alternative dispute resolution</Eyebrow>
            <h2 className={h2}>
              Beyond Litigation. <em className="text-gold">Towards Resolution.</em>
            </h2>
            <p className="mt-4 text-[15px] leading-[1.85] text-slate-200">
              Not every dispute needs to follow an adversarial path. Mediation and
              arbitration provide structured alternatives that can help parties explore
              practical resolutions with clarity and discretion.
            </p>
          </Reveal>
          <div className="mt-6 grid gap-6 md:grid-cols-[1fr_auto_1fr] md:gap-8">
            <Reveal className="border border-white/20 bg-navy/60 p-6 backdrop-blur-sm">
              <HeartHandshake className="text-gold" size={28} strokeWidth={1.3} />
              <h3 className="mt-3 font-serif text-2xl font-medium">Mediation</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">
                A collaborative process in which a neutral mediator facilitates
                communication, helping parties identify shared interests and explore a
                considered settlement.
              </p>
            </Reveal>
            <span className="mx-auto h-px w-16 self-center bg-gold md:h-24 md:w-px" />
            <Reveal
              delay={0.1}
              className="border border-white/20 bg-navy/60 p-6 backdrop-blur-sm"
            >
              <Scale className="text-gold" size={28} strokeWidth={1.3} />
              <h3 className="mt-3 font-serif text-2xl font-medium">Arbitration</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">
                A structured, adjudicatory process in which a neutral arbitrator hears
                evidence and arguments and renders a binding award, subject to applicable
                law.
              </p>
            </Reveal>
          </div>
          <Link className={cn(btn.gold, "mt-6")} href="/mediation-arbitration">
            Explore Mediation &amp; Arbitration <ArrowUpRight size={16} />
          </Link>
        </div>
      </section>

      {/* 8. FAQ */}
      <section className={cn("bg-paper", pad)}>
        <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-[.8fr_1.4fr] lg:gap-14">
          <Reveal className="lg:sticky lg:top-28 lg:self-start">
            <Eyebrow>Frequently asked questions</Eyebrow>
            <h2 className={cn(h2, "text-navy")}>
              Questions, <em className="text-gold">Answered Simply</em>
            </h2>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-slate-600">
              General information only — not legal advice. Every matter depends on its own
              facts and the applicable law.
            </p>
          </Reveal>
          <Reveal>
            <Accordion items={faqs} defaultOpen={["services"]} />
          </Reveal>
        </div>
      </section>

      {/* 9. CTA */}
      <section className="relative overflow-hidden bg-navy px-5 py-8 text-center text-white sm:py-10">
        <span className="absolute inset-x-0 top-0 h-px bg-gold" />
        <div className="pointer-events-none absolute top-1/2 left-1/2 size-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-gold/15" />
        <div className="pointer-events-none absolute top-1/2 left-1/2 size-[340px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-gold/25" />
        <Reveal className="relative mx-auto flex max-w-3xl flex-col items-center">
          <Eyebrow light className="justify-center">
            A conversation can bring clarity
          </Eyebrow>
          <h2 className="mt-4 font-serif text-3xl leading-tight tracking-tight sm:text-4xl lg:text-5xl">
            Every Legal Challenge Deserves{" "}
            <em className="text-gold">Thoughtful Attention.</em>
          </h2>
          <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-slate-200">
            Connect with Ionic Legal to discuss your concerns and understand the available
            legal pathways.
          </p>
          <div className="mt-7 flex w-full flex-col justify-center gap-3 sm:w-auto sm:flex-row">
            <a className={btn.gold} href={phone.href}>
              <Phone size={15} /> Call Now
            </a>
            <Link className={btn.outline} href="/contact">
              Send an Inquiry <ArrowUpRight size={15} />
            </Link>
          </div>
        </Reveal>
      </section>
    </>
  )
}
