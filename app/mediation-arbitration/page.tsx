import { Check, Handshake, Gavel, Lock, Flag, Compass } from "lucide-react"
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
  "Mediation & Arbitration | Ionic Legal",
  "Alternative dispute resolution through mediation and arbitration — private, structured and considered resolution of financial and contractual disputes.",
  "/mediation-arbitration",
)

const compare = [
  {
    icon: Handshake,
    label: "Mediation",
    points: [
      "Collaborative process",
      "Neutral mediator",
      "Focus on communication",
      "Mutually considered settlement",
    ],
    text: "A collaborative process where a neutral mediator facilitates communication between parties. The focus is on identifying shared interests and exploring potential settlements without the power to impose a decision.",
  },
  {
    icon: Gavel,
    label: "Arbitration",
    points: [
      "Structured adjudicatory process",
      "Neutral arbitrator",
      "Presentation of evidence",
      "Binding arbitral award, subject to applicable law",
    ],
    text: "A more formal, adjudicatory process where a neutral arbitrator (or a panel) hears evidence and arguments to render a binding decision, known as an award, which is enforceable in a court of law.",
  },
]

const aspects = [
  {
    icon: Compass,
    title: "Party Autonomy",
    text: "Parties have the freedom to agree on the procedure, the seat of arbitration, and the appointment of the neutral intervention, provided it complies with the law.",
  },
  {
    icon: Lock,
    title: "Confidentiality",
    text: "Unlike court proceedings, ADR is private. This is particularly vital for financial and contractual disputes where sensitive commercial information must be protected.",
  },
  {
    icon: Flag,
    title: "Finality of Awards",
    text: "Arbitral awards are generally final and subject to very limited grounds for challenge, ensuring that disputes reach a definitive conclusion.",
  },
]

export default function AdrPage() {
  return (
    <>
      <PageHero
        eyebrow="ALTERNATIVE DISPUTE RESOLUTION"
        title="Beyond Disputes."
        accent="Towards Resolution."
        description="Supporting considered resolutions through mediation, arbitration and structured dialogue."
        crumb="Mediation & Arbitration"
        primary={{ text: "Contact Our Office", href: "/contact" }}
        secondary={{ text: "Call Now", href: "tel:+919800000037" }}
        images={heroImages.adr}
      />

      <Section split>
        <SectionHeading
          eyebrow="Introduction to ADR"
          title="Alternative Dispute"
          accent="Resolution"
        />
        <Prose>
          <p className="font-serif text-xl leading-relaxed text-navy sm:text-2xl">
            In the modern legal landscape, the resolution of disputes does not always
            require the adversarial environment of a courtroom.
          </p>
          <p>
            Alternative Dispute Resolution (ADR) provides a structured framework for
            resolving conflicts through more flexible, private, and often more efficient
            means. Mediation and arbitration serve as the two primary pillars of this
            approach, offering parties a way to reach considered resolutions outside of
            traditional litigation.
          </p>
        </Prose>
      </Section>

      <Section tone="paper">
        <SectionHeading
          eyebrow="Neutral intervention"
          title="Mediation vs"
          accent="Arbitration"
        />
        <Prose className="mb-6">
          <p>
            The transition from conflict to resolution through ADR is defined by the
            presence of a neutral third party. Unlike litigation, which is governed
            strictly by judicial schedules and public records, these processes allow for a
            degree of control over the environment and the pace of the proceedings.
          </p>
        </Prose>
        <div className="grid gap-6 md:grid-cols-2">
          {compare.map((c) => (
            <article
              key={c.label}
              className="flex flex-col border border-t-2 border-line border-t-gold bg-white p-8 transition hover:border-gold hover:shadow-xl hover:shadow-navy/10"
            >
              <c.icon className="text-gold-dark" size={32} strokeWidth={1.2} />
              <h3 className="mt-5 font-serif text-3xl font-medium text-navy">
                {c.label}
              </h3>
              <ul className="mt-5 space-y-3">
                {c.points.map((p) => (
                  <li key={p} className="flex items-start gap-3 text-sm text-slate-700">
                    <Check size={16} className="mt-0.5 shrink-0 text-gold" />
                    {p}
                  </li>
                ))}
              </ul>
              <p className="mt-6 border-t border-line pt-5 text-sm leading-relaxed text-slate-600">
                {c.text}
              </p>
            </article>
          ))}
        </div>
      </Section>

      <Section split>
        <SectionHeading eyebrow="The law" title="The Legal" accent="Framework" />
        <Prose>
          <p>
            The primary statutory authority governing these processes is the Arbitration
            and Conciliation Act, 1996, which is based on the UNCITRAL Model Law. This
            legislation provides the necessary legal certainty and enforceability for both
            domestic and international commercial disputes.
          </p>
        </Prose>
      </Section>

      <Section tone="paper">
        <SectionHeading eyebrow="In practice" title="Key Procedural" accent="Aspects" />
        <CardGrid>
          {aspects.map((a, i) => (
            <FeatureCard key={a.title} icon={a.icon} title={a.title} index={i}>
              {a.text}
            </FeatureCard>
          ))}
        </CardGrid>
      </Section>

      <Section split tone="navy">
        <SectionHeading
          light
          eyebrow="Neutral conduct"
          title="The Role of the Mediator"
          accent="and Arbitrator"
        />
        <Prose light>
          <p>
            The integrity of the ADR process rests on the professional conduct of the
            neutral party. This role is defined by several core principles:
          </p>
        </Prose>
        <PullQuote light>
          “Work as a mediator and arbitrator in financial and contractual disputes is
          guided by impartiality, careful listening, and a focus on helping parties work
          toward considered resolutions.”
        </PullQuote>
        <Prose light>
          <p>
            Effective intervention requires a balance of technical legal knowledge and the
            ability to manage the interpersonal dynamics of a dispute. The objective is to
            reduce the emotional and financial friction that often accompanies long-term
            litigation.
          </p>
        </Prose>
      </Section>

      <Section split>
        <SectionHeading
          eyebrow="Our practice"
          title="Professional Guidance at"
          accent="Ionic Legal"
        />
        <Prose>
          <p>
            Ionic Legal approaches mediation and arbitration with a commitment to
            procedural rigor and professional integrity. The firm assists clients in
            navigating the nuances of arbitration agreements, representing interests in
            ADR proceedings, and acting as a neutral facilitator to resolve complex
            financial and matrimonial disputes. By prioritizing clear communication and
            thoughtful preparation, the firm helps parties reach outcomes that are both
            legally sound and practically sustainable.
          </p>
        </Prose>
      </Section>

      <RelatedPractices current="mediation-arbitration" />
      <ContactCta title="Prefer resolution over confrontation?" accent="Let us talk." />
    </>
  )
}
