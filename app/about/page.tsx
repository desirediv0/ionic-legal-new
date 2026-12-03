import { PageHero } from "@/components/page-hero"
import { heroImages } from "@/lib/hero-images"
import {
  ContactCta,
  Prose,
  PullQuote,
  RelatedPractices,
  Section,
  SectionHeading,
} from "@/components/page-parts"
import { pageMetadata } from "@/lib/metadata"

export const metadata = pageMetadata(
  "About Ionic Legal | Thoughtful Counsel",
  "Learn about Ionic Legal’s careful, discreet approach to representation, negotiation and alternative dispute resolution.",
  "/about",
)

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="ABOUT IONIC LEGAL"
        title="Professional Integrity."
        accent="Thoughtful Guidance."
        description="Building trusted legal relationships through careful listening, discretion and considered preparation."
        crumb="About Us"
        primary={{ text: "Explore Our Practice", href: "/#practice" }}
        secondary={{ text: "Contact Our Office", href: "/contact" }}
        images={heroImages.about}
      />

      <Section split>
        <SectionHeading eyebrow="Who we are" title="About" accent="Ionic Legal" />
        <Prose>
          <p className="font-serif text-xl leading-relaxed text-navy sm:text-2xl">
            At Ionic Legal, we believe that the most effective legal guidance is built on
            a foundation of careful listening, discretion, and thoughtful preparation.
          </p>
          <p>
            We represent individuals and organizations navigating complex legal
            landscapes, ensuring that every case is approached with the gravity and
            attention it deserves.
          </p>
        </Prose>
      </Section>

      <Section split tone="paper">
        <SectionHeading eyebrow="What we do" title="Our" accent="Practice" />
        <Prose>
          <p>
            Our firm provides comprehensive support across a focused range of legal areas,
            including criminal matters, matrimonial disputes, and domestic violence cases.
            We also offer specialized counsel in cheque bounce litigation and the drafting
            and management of international contracts.
          </p>
          <p>
            We understand that legal challenges—whether personal or professional—can be
            taxing. Our role is to provide a steady hand, offering clear communication and
            strategic advice to help our clients move forward with confidence.
          </p>
        </Prose>
      </Section>

      <Section split>
        <SectionHeading
          eyebrow="Alternative dispute resolution"
          title="Mediation &"
          accent="Arbitration"
        />
        <Prose>
          <p>
            In addition to our courtroom advocacy, we are deeply committed to alternative
            dispute resolution. Our work as a mediator and arbitrator in financial and
            contractual disputes is guided by impartiality, careful listening, and a focus
            on helping parties work toward considered resolutions. By prioritizing
            dialogue and neutral evaluation, we help clients resolve conflicts efficiently
            while preserving professional relationships and individual privacy.
          </p>
        </Prose>
      </Section>

      <Section split tone="navy">
        <SectionHeading light eyebrow="How we work" title="Our" accent="Approach" />
        <PullQuote light>
          “Legal resolution is not merely about representation; it is about finding a
          sustainable path forward through integrity and insight.”
        </PullQuote>
        <Prose light>
          <p>
            Ionic Legal was established to transcend the typical solicitor-client dynamic.
            We serve as trusted advisors who value the long-term well-being of our
            clients. Whether we are negotiating an international agreement or representing
            a client in a sensitive domestic matter, our commitment to professional
            excellence and trust-building remains constant.
          </p>
        </Prose>
      </Section>

      <RelatedPractices current="about" />
      <ContactCta />
    </>
  )
}
