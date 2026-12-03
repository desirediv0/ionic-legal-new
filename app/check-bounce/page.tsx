import { ClipboardCheck, Scale, Timer } from "lucide-react"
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
  Timeline,
} from "@/components/page-parts"
import { pageMetadata } from "@/lib/metadata"

export const metadata = pageMetadata(
  "Cheque Bounce & Section 138 Matters | Ionic Legal",
  "Representation for complainants and accused in cheque dishonour matters under Section 138 of the Negotiable Instruments Act, 1881.",
  "/check-bounce",
)

const steps = [
  {
    title: "The Return Memo",
    body: "The process begins with the bank’s formal notification that the cheque has been dishonored.",
  },
  {
    title: "The Statutory Notice",
    body: "A key requirement is the issuance of a legal demand notice to the drawer within thirty days of receiving the return memo. This notice provides a fifteen-day period for the drawer to make payment.",
  },
  {
    title: "Criminal Complaint",
    body: "Should the payment not be forthcoming, a complaint may be filed in the appropriate jurisdiction. The law provides for penal consequences, including imprisonment and/or a fine, as well as provisions for interim compensation under Section 143A, which allows the court to direct the accused to pay a portion of the cheque amount during the pendency of the proceedings.",
  },
]

const approach = [
  {
    icon: ClipboardCheck,
    title: "Assessment",
    text: "Reviewing the documentation, including the original cheque, the bank return memo, and the evidence of the debt or liability, to determine the strength of the matter.",
  },
  {
    icon: Timer,
    title: "Compliance",
    text: "Ensuring adherence to statutory timelines and procedural requirements, such as the correct issuance and service of legal notices.",
  },
  {
    icon: Scale,
    title: "Representation",
    text: "Managing the progression of the case, from the filing of the complaint and the summoning stage through to the trial and, where applicable, settlement negotiations or execution proceedings.",
  },
]

export default function ChequeBouncePage() {
  return (
    <>
      <PageHero
        eyebrow="CHEQUE DISHONOUR MATTERS"
        title="Protecting Your Legal"
        accent="and Financial Interests."
        description="Measured legal assessment and procedural representation in cheque dishonour matters."
        crumb="Check Bounce"
        primary={{ text: "Contact Our Office", href: "/contact" }}
        secondary={{ text: "Call Now", href: "tel:+919800000037" }}
        images={heroImages.cheque}
      />

      <Section split>
        <SectionHeading eyebrow="Introduction" title="Cheque" accent="Bounce" />
        <Prose>
          <p className="font-serif text-xl leading-relaxed text-navy sm:text-2xl">
            A cheque, while a common instrument of commerce, represents a formal promise
            to pay. When that promise is not met—leading to the dishonor of a cheque—it
            transforms a routine financial transaction into a matter of legal concern.
          </p>
          <p>
            At Ionic Legal, we approach these matters by analyzing the underlying
            transaction, the requirements of the Negotiable Instruments Act, 1881, and the
            specific facts at hand.
          </p>
        </Prose>
      </Section>

      <Section split tone="paper">
        <SectionHeading eyebrow="The law" title="Legal" accent="Perspective" />
        <Prose>
          <p>
            Cheque dishonour for insufficiency of funds or other reasons is governed by
            the Negotiable Instruments Act, 1881. Section 138 of the Act establishes the
            framework for treating such dishonour as an offense, aiming to instill
            confidence in the usage of cheques for commercial and personal transactions.
          </p>
          <p>
            Our practice focuses on the procedural rigor required by law. The legal
            process is strictly time-bound.
          </p>
        </Prose>
      </Section>

      <Section>
        <SectionHeading
          eyebrow="Step by step"
          title="Understanding the"
          accent="Legal Process"
        />
        <Timeline steps={steps} />
      </Section>

      <Section tone="paper">
        <SectionHeading eyebrow="How we work" title="Our" accent="Approach" />
        <Prose className="mb-6">
          <p>
            We provide representation for both complainants seeking to enforce their legal
            rights and recovery of dues, and for those facing allegations under the Act.
            Our work involves:
          </p>
        </Prose>
        <CardGrid>
          {approach.map((a, i) => (
            <FeatureCard key={a.title} icon={a.icon} title={a.title} index={i}>
              {a.text}
            </FeatureCard>
          ))}
        </CardGrid>
        <Prose className="mt-8">
          <p>
            Legal rights in cheque bounce matters are heavily dependent on technical
            compliance. We prioritize a measured, fact-based analysis to help clients
            understand their position under the law and the implications of the
            proceedings.
          </p>
        </Prose>
      </Section>

      <RelatedPractices current="check-bounce" />
      <ContactCta
        title="Received or issued a dishonoured cheque?"
        accent="Act within the timelines."
      />
    </>
  )
}
