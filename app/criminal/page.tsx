import { Gavel, Landmark, Scale, ScrollText, Wallet } from "lucide-react"
import { PageHero } from "@/components/page-hero"
import { heroImages } from "@/lib/hero-images"
import {
  CardGrid,
  ContactCta,
  FeatureCard,
  Prose,
  PullQuote,
  RelatedPractices,
  Section,
  SectionHeading,
} from "@/components/page-parts"
import { pageMetadata } from "@/lib/metadata"

export const metadata = pageMetadata(
  "Criminal Defense & Advocacy | Ionic Legal",
  "Discreet criminal defense and advocacy: bail, white-collar matters, quashing of FIRs, trial advocacy and appeals, grounded in procedural integrity.",
  "/criminal",
)

const areas = [
  {
    icon: Scale,
    title: "Bail and Anticipatory Bail",
    text: "We prioritize the restoration of liberty, representing clients in applications for regular, interim, and anticipatory bail across various judicial levels.",
  },
  {
    icon: Wallet,
    title: "Financial and White-Collar Crimes",
    text: "Navigating allegations related to fraud, embezzlement, and economic offenses requires a technical understanding of financial records and statutory compliance.",
  },
  {
    icon: ScrollText,
    title: "Quashing of FIRs and Petitions",
    text: "In instances where proceedings are misdirected or lack legal merit, we seek remedies through the High Courts to prevent unnecessary litigation.",
  },
  {
    icon: Gavel,
    title: "Trial Advocacy",
    text: "From the framing of charges to the final arguments, we provide a structured defense based on thorough cross-examination and evidentiary analysis.",
  },
  {
    icon: Landmark,
    title: "Appellate Practice",
    text: "We represent clients in appeals and revisions, challenging convictions or seeking legal clarity on points of law.",
  },
]

export default function CriminalPage() {
  return (
    <>
      <PageHero
        eyebrow="CRIMINAL DEFENSE & ADVOCACY"
        title="Protecting Rights."
        accent="Defending Liberty."
        description="Careful legal analysis, procedural diligence and considered representation in criminal matters."
        crumb="Criminal"
        primary={{ text: "Contact Our Office", href: "/contact" }}
        secondary={{ text: "Call Now", href: "tel:+919800000037" }}
        images={heroImages.criminal}
      />

      <Section split>
        <SectionHeading
          eyebrow="Introduction"
          title="Criminal Defense and"
          accent="Advocacy"
        />
        <Prose>
          <p className="font-serif text-xl leading-relaxed text-navy sm:text-2xl">
            Criminal proceedings are often defined by their suddenness and the immediate
            weight they place on an individual’s liberty and reputation.
          </p>
          <p>
            At Ionic Legal, we approach criminal defense not merely as a matter of
            litigation, but as a rigorous exercise in protecting the fundamental right to
            a fair process. Our practice is built on the understanding that behind every
            case file is a person navigating one of the most challenging periods of their
            life.
          </p>
        </Prose>
      </Section>

      <Section split tone="paper">
        <SectionHeading
          eyebrow="Our method"
          title="A Procedural and"
          accent="Substantive Approach"
        />
        <Prose>
          <p>
            In the realm of criminal law, details are the primary line of defense. We
            focus on the procedural integrity of the investigation and the substantive
            merits of the allegations. Whether representing a client during the early
            stages of an investigation or at the trial stage, our role is to ensure that
            the facts are presented clearly and that every legal protection is fully
            exercised.
          </p>
        </Prose>
        <PullQuote>
          “Defending a client is a commitment to the rule of law. It requires a quiet,
          persistent focus on the evidence and a refusal to allow the narrative to be
          shaped by anything other than the facts.”
        </PullQuote>
      </Section>

      <Section>
        <SectionHeading eyebrow="Practice areas" title="Key Areas of" accent="Practice" />
        <CardGrid>
          {areas.map((a, i) => (
            <FeatureCard key={a.title} icon={a.icon} title={a.title} index={i}>
              {a.text}
            </FeatureCard>
          ))}
        </CardGrid>
      </Section>

      <Section split tone="navy">
        <SectionHeading
          light
          eyebrow="Our philosophy"
          title="The Philosophy of"
          accent="Ionic Legal"
        />
        <Prose light>
          <p>
            We believe that a criminal lawyer’s greatest tool is a prepared mind. Our
            approach is characterized by discretion and a refusal to engage in the
            sensationalism that often surrounds criminal matters. By maintaining a
            professional distance from the noise of a case, we are better able to focus on
            the quiet work of building a resilient legal strategy.
          </p>
        </Prose>
      </Section>

      <RelatedPractices current="criminal" />
      <ContactCta
        title="Facing a criminal matter?"
        accent="Speak with us in confidence."
      />
    </>
  )
}
