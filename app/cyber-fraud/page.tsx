import {
  Banknote,
  FileWarning,
  Fingerprint,
  Globe,
  ShieldCheck,
  UserX,
} from "lucide-react"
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
  Timeline,
} from "@/components/page-parts"
import { pageMetadata } from "@/lib/metadata"

export const metadata = pageMetadata(
  "Cyber Fraud & Digital Crime | Ionic Legal",
  "Legal guidance on cyber fraud, identity theft and digital misappropriation under the Information Technology Act, 2000 and the Bharatiya Nyaya Sanhita.",
  "/cyber-fraud",
)

const categories = [
  {
    icon: Globe,
    title: "Fraudulent Platforms",
    text: "The creation of “mirror” or fake websites designed to mimic legitimate financial institutions, e-commerce portals, or government agencies to illicitly obtain sensitive data.",
  },
  {
    icon: Fingerprint,
    title: "Identity and Data Theft",
    text: "Unauthorized access to personal identifiable information (PII) used to facilitate unauthorized financial transactions or other deceptive activities.",
  },
  {
    icon: Banknote,
    title: "Financial Misappropriation",
    text: "The use of digital communication to induce the transfer of funds under false pretenses, often involving international jurisdictions that complicate recovery efforts.",
  },
]

const provisions = [
  {
    icon: UserX,
    title: "Identity Theft and Impersonation",
    text: "Sections of the IT Act specifically penalize the fraudulent use of electronic signatures, passwords, or any other unique identification feature.",
  },
  {
    icon: FileWarning,
    title: "Cheating by Personation",
    text: "Utilizing computer resources to deceive or cheat, which carries significant criminal penalties.",
  },
  {
    icon: ShieldCheck,
    title: "Data Privacy Violations",
    text: "Failure to protect sensitive personal data, leading to liability for corporate entities under established data protection rules.",
  },
]

const steps = [
  {
    title: "Information Preservation",
    body: "Securing logs, communication records, and transaction metadata that serve as critical evidence in digital forensics.",
  },
  {
    title: "Statutory Reporting",
    body: "Filing formal complaints through the National Cyber Crime Reporting Portal and coordinating with specialized Cyber Cells of law enforcement agencies.",
  },
  {
    title: "Intermediary Liability",
    body: "Engaging with banks, payment gateways, and internet service providers to mitigate ongoing damage and identify the point of compromise.",
  },
]

export default function CyberFraudPage() {
  return (
    <>
      <PageHero
        eyebrow="CYBER LAW & DIGITAL FRAUD"
        title="Legal Guidance in a"
        accent="Changing Digital Landscape."
        description="Addressing digital deception, financial fraud and complex technology-related legal concerns."
        crumb="Cyber Fraud"
        primary={{ text: "Contact Our Office", href: "/contact" }}
        secondary={{ text: "Call Now", href: "tel:+919800000037" }}
        images={heroImages.cyber}
      />

      <Section split>
        <SectionHeading
          eyebrow="Introduction"
          title="Cyber Fraud and the"
          accent="Digital Landscape"
        />
        <Prose>
          <p className="font-serif text-xl leading-relaxed text-navy sm:text-2xl">
            In an increasingly digitized economy, the intersection of technology and law
            has given rise to complex challenges.
          </p>
          <p>
            Cyber fraud, encompassing a wide array of deceptive practices conducted via
            digital channels, has become a significant area of concern for individuals and
            businesses alike. From sophisticated phishing schemes to the proliferation of
            fraudulent websites, the digital landscape requires a measured understanding
            of both technical risks and legal protections.
          </p>
        </Prose>
      </Section>

      <Section tone="paper">
        <SectionHeading
          eyebrow="Nature of the threat"
          title="The Nature of"
          accent="Digital Deception"
        />
        <Prose className="mb-6">
          <p>
            Modern cyber fraud often relies on the exploitation of trust and the anonymity
            provided by the internet. These matters frequently involve:
          </p>
        </Prose>
        <CardGrid>
          {categories.map((c, i) => (
            <FeatureCard key={c.title} icon={c.icon} title={c.title} index={i}>
              {c.text}
            </FeatureCard>
          ))}
        </CardGrid>
      </Section>

      <Section split>
        <SectionHeading eyebrow="The law" title="The Regulatory" accent="Framework" />
        <Prose>
          <p>
            Legal responses to cyber fraud are governed by a combination of the
            Information Technology Act, 2000, and the Bharatiya Nyaya Sanhita
            (BNS)—formerly the Penal Code. These statutes provide the framework for
            addressing unauthorized access to computer systems, data theft, and electronic
            forgery.
          </p>
        </Prose>
      </Section>

      <Section tone="paper">
        <SectionHeading eyebrow="Statutes" title="Key Statutory" accent="Provisions" />
        <Prose className="mb-6">
          <p>The legal process often centers on specific violations, such as:</p>
        </Prose>
        <CardGrid>
          {provisions.map((c, i) => (
            <FeatureCard key={c.title} icon={c.icon} title={c.title} index={i}>
              {c.text}
            </FeatureCard>
          ))}
        </CardGrid>
      </Section>

      <Section tone="navy">
        <SectionHeading
          light
          eyebrow="Acting quickly"
          title="Procedural Response"
          accent="and Mitigation"
        />
        <Prose light>
          <p>
            Addressing cyber fraud requires immediate and precise procedural action. The
            legal lifecycle of a cyber fraud matter typically includes:
          </p>
        </Prose>
        <PullQuote light>
          “The effectiveness of a legal remedy in cyber-crime is often dictated by the
          speed of the initial response, particularly in the freezing of tainted assets
          and the preservation of digital footprints.”
        </PullQuote>
        <Timeline light steps={steps} />
      </Section>

      <Section split>
        <SectionHeading
          eyebrow="How we assist"
          title="The Role of"
          accent="Legal Counsel"
        />
        <Prose>
          <p>
            Ionic Legal approaches cyber fraud matters with a focus on technical accuracy
            and procedural compliance. The firm provides guidance on navigating the
            complexities of digital evidence, representing interests in investigations,
            and pursuing remedies through both criminal and civil litigation channels. By
            emphasizing a thorough understanding of the evolving digital landscape, the
            firm assists in addressing the legal repercussions of digital deception with
            discretion and professional rigor.
          </p>
        </Prose>
      </Section>

      <RelatedPractices current="cyber-fraud" />
      <ContactCta
        title="Targeted by digital fraud?"
        accent="Speed matters — reach out today."
      />
    </>
  )
}
