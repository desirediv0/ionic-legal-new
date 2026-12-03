import { Baby, Coins, Handshake, Heart, Home, ShieldAlert, Users } from "lucide-react"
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
  "Matrimonial & Family Disputes | Ionic Legal",
  "Care, discretion and clear legal guidance for divorce, maintenance, child custody, domestic abuse, family property and guardianship matters.",
  "/matrimonial-family-disputes",
)

const areas = [
  {
    icon: Heart,
    title: "Divorce and Separation",
    text: "Guidance through mutual or contested proceedings and related arrangements.",
  },
  {
    icon: Coins,
    title: "Maintenance and Financial Support",
    text: "Assistance with claims and discussions concerning financial support and related obligations.",
  },
  {
    icon: Baby,
    title: "Child Custody and Parenting Arrangements",
    text: "Support in addressing a child’s care, residence, contact and wellbeing.",
  },
  {
    icon: Handshake,
    title: "Mediation and Negotiated Settlements",
    text: "Helping parties explore practical, considered solutions where resolution is possible.",
  },
  {
    icon: ShieldAlert,
    title: "Domestic Abuse Matters",
    text: "Assistance in seeking appropriate protective measures and addressing related family-law concerns.",
  },
  {
    icon: Home,
    title: "Family Property and Settlements",
    text: "Help with family arrangements, settlements and disputes involving shared assets.",
  },
  {
    icon: Users,
    title: "Guardianship",
    text: "Guidance on matters concerning the care and legal responsibility of children or other dependants.",
  },
]

export default function FamilyPage() {
  return (
    <>
      <PageHero
        eyebrow="FAMILY LAW & LEGAL GUIDANCE"
        title="Guidance Through Life’s Most"
        accent="Difficult Legal Challenges."
        description="Thoughtful and discreet legal guidance for sensitive family matters, relationships and important decisions."
        crumb="Matrimonial & Family Disputes"
        primary={{ text: "Contact Our Office", href: "/contact" }}
        secondary={{ text: "Call Now", href: "tel:+919800000037" }}
        images={heroImages.family}
      />

      <Section split>
        <SectionHeading
          eyebrow="Introduction"
          title="Matrimonial and"
          accent="Family Disputes"
        />
        <Prose>
          <p className="font-serif text-xl leading-relaxed text-navy sm:text-2xl">
            Sometimes, a family’s difficulties first become apparent in the quiet of an
            ordinary conversation—at a kitchen table, perhaps, where words that once came
            easily now feel difficult to say. When relationships enter a period of
            profound change, the emotional strain can be heavy. Uncertainty about the
            legal process should not add to it.
          </p>
          <p>
            Family disputes are deeply personal. They can affect relationships, finances,
            living arrangements and, above all, the wellbeing of children. At Ionic Legal,
            we approach each matter with care, discretion and respect for everyone
            involved. We combine thoughtful listening with careful legal guidance, helping
            clients understand their options and consider the consequences of each step.
          </p>
        </Prose>
      </Section>

      <Section split tone="paper">
        <SectionHeading
          eyebrow="Our approach"
          title="Clarity in a"
          accent="difficult situation"
        />
        <Prose>
          <p>
            Our role is not to inflame conflict, but to help bring clarity to a difficult
            situation. We work to safeguard our clients’ rights and, where possible, help
            the parties reach practical, sustainable arrangements. Depending on the
            circumstances and applicable law, this may involve negotiation, mediation or
            formal proceedings. Any agreement should reflect the family’s realities and be
            capable of being clearly understood and properly implemented.
          </p>
        </Prose>
      </Section>

      <Section>
        <SectionHeading eyebrow="Practice areas" title="Our Areas of" accent="Practice" />
        <CardGrid>
          {areas.map((a, i) => (
            <FeatureCard key={a.title} icon={a.icon} title={a.title} index={i}>
              {a.text}
            </FeatureCard>
          ))}
        </CardGrid>
        <Prose className="mt-8">
          <p>
            Every family’s circumstances are different. We take the time to listen,
            explain the available pathways clearly and help clients consider their next
            steps. The laws and procedures that apply depend on the relevant jurisdiction
            and the details of the matter.
          </p>
        </Prose>
      </Section>

      <RelatedPractices current="matrimonial-family-disputes" />
      <ContactCta
        eyebrow="Legal guidance"
        title="Take the first step"
        accent="with care and clarity."
      />
    </>
  )
}
