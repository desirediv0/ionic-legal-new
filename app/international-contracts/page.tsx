import {
  BadgeCheck,
  Briefcase,
  Code2,
  Factory,
  FileLock2,
  Gavel,
  Mic2,
  Package,
  Store,
  Wrench,
} from "lucide-react"
import { PageHero } from "@/components/page-hero"
import { heroImages } from "@/lib/hero-images"
import {
  CardGrid,
  ContactCta,
  FeatureCard,
  Prose,
  RelatedPractices,
  Section,
  SectionHeading,
} from "@/components/page-parts"
import { pageMetadata } from "@/lib/metadata"

export const metadata = pageMetadata(
  "International Contracts | Ionic Legal",
  "Drafting and review of international commercial agreements — NDAs, supply, service, manufacturing, SaaS, IP, franchise, talent and settlement agreements.",
  "/international-contracts",
)

const services = [
  {
    icon: FileLock2,
    title: "Non-Disclosure and Confidentiality Agreements",
    text: "Setting out what information is protected, how it may be used, and when it may be shared.",
  },
  {
    icon: Package,
    title: "Master Supply Agreements",
    text: "Clarifying ordering, delivery, quality standards, payment, and each party’s responsibilities.",
  },
  {
    icon: Briefcase,
    title: "Master Service Agreements",
    text: "Establishing the general terms for ongoing services, with project-specific details addressed separately.",
  },
  {
    icon: Wrench,
    title: "Prototype Development Agreements",
    text: "Addressing project roles, milestones, confidentiality, and ownership or use of the work produced.",
  },
  {
    icon: Factory,
    title: "Manufacturing Agreements",
    text: "Covering production requirements, specifications, quality expectations, delivery, and commercial terms.",
  },
  {
    icon: Code2,
    title: "Software Development and SaaS Agreements",
    text: "Defining development or subscription arrangements, service responsibilities, access, and use of software.",
  },
  {
    icon: BadgeCheck,
    title: "Intellectual Property Agreements",
    text: "Addressing the assignment, licensing, and permitted use of intellectual property.",
  },
  {
    icon: Store,
    title: "Franchise Agreements",
    text: "Setting out the rights and responsibilities involved in operating under a brand and business system.",
  },
  {
    icon: Mic2,
    title: "Singer and Talent Agreements",
    text: "Documenting performance commitments, compensation, recording or usage rights, and related terms.",
  },
  {
    icon: Gavel,
    title: "Settlement Agreements",
    text: "Recording agreed resolutions and clearly setting out the matters the parties intend to settle.",
  },
]

export default function ContractsPage() {
  return (
    <>
      <PageHero
        eyebrow="COMMERCIAL & CONTRACTUAL LAW"
        title="Clarity in Agreements."
        accent="Confidence in Business."
        description="Practical legal guidance for commercial agreements, international transactions and business relationships."
        crumb="International Contracts"
        primary={{ text: "Contact Our Office", href: "/contact" }}
        secondary={{ text: "Call Now", href: "tel:+919800000037" }}
        images={heroImages.contracts}
      />

      <Section split>
        <SectionHeading eyebrow="Introduction" title="International" accent="Contracts" />
        <Prose>
          <p className="font-serif text-xl leading-relaxed text-navy sm:text-2xl">
            A business opportunity can begin with a promising email, a new overseas
            partner, or a conversation about developing a product together. The excitement
            is real—but so are the unanswered questions.
          </p>
          <p>
            Who owns the design once a prototype is complete? What happens if a shipment
            is delayed or fails to meet specifications? Can confidential information be
            used for another purpose? And if a disagreement arises, how will the parties
            resolve it?
          </p>
        </Prose>
      </Section>

      <Section split tone="paper">
        <SectionHeading
          eyebrow="Why it matters"
          title="Why Contract"
          accent="Clarity Matters"
        />
        <Prose>
          <p>
            These details can shape the relationship long after the first handshake. A
            carefully drafted or reviewed contract helps turn expectations into clear
            terms: who is responsible for what, how the work will proceed, and what
            happens if plans change. It can also help identify unclear or one-sided
            provisions before they become sources of conflict.
          </p>
        </Prose>
      </Section>

      <Section>
        <SectionHeading eyebrow="Practice areas" title="Our Contract" accent="Services" />
        <CardGrid>
          {services.map((s, i) => (
            <FeatureCard key={s.title} icon={s.icon} title={s.title} index={i}>
              {s.text}
            </FeatureCard>
          ))}
        </CardGrid>
      </Section>

      <Section split tone="navy">
        <SectionHeading light eyebrow="How we work" title="Our" accent="Approach" />
        <Prose light>
          <p>
            At Ionic Legal, we work with businesses to prepare and review international
            commercial agreements in the context of the deal and the relationship behind
            it. Our aim is to make the terms understandable, practical, and aligned with
            the parties’ intended arrangements—not simply to fill a document with legal
            language.
          </p>
          <p>
            Where appropriate, we can also assist with negotiations and dispute-resolution
            provisions, including mediation and arbitration clauses. Every agreement is
            considered in its business context, with attention to the parties’ roles, the
            practical realities of the transaction, and the arrangements they intend to
            make.
          </p>
        </Prose>
      </Section>

      <RelatedPractices current="international-contracts" />
      <ContactCta
        title="Planning an agreement?"
        accent="Let us help you get the terms right."
      />
    </>
  )
}
