export const practices = [
  {
    slug: "matrimonial-family-disputes",
    href: "/matrimonial-family-disputes",
    short: "Matrimonial & Family Disputes",
    title: "Matrimonial and Family Disputes",
    description:
      "Thoughtful guidance through sensitive family changes, with a focus on clarity, discretion and practical arrangements.",
    image: "/images/family.jpg",
  },
  {
    slug: "criminal",
    href: "/criminal",
    short: "Criminal Defense & Advocacy",
    title: "Criminal Defense and Advocacy",
    description:
      "Measured, discreet representation grounded in procedural integrity, evidence and the right to a fair process.",
    image: "/images/criminal.jpg",
  },
  {
    slug: "international-contracts",
    href: "/international-contracts",
    short: "International Contracts",
    title: "International Contracts",
    description:
      "Practical drafting and review of commercial agreements that turn expectations into clear terms.",
    image: "/images/contracts.jpg",
  },
  {
    slug: "check-bounce",
    href: "/check-bounce",
    short: "Cheque Bounce",
    title: "Cheque Bounce",
    description:
      "Fact-based advice for complainants and respondents in cheque dishonour matters under Section 138.",
    image: "/images/cheque.jpg",
  },
  {
    slug: "cyber-fraud",
    href: "/cyber-fraud",
    short: "Cyber Fraud",
    title: "Cyber Fraud and Digital Crime",
    description:
      "Guidance through digital fraud concerns, evidence preservation and timely legal action.",
    image: "/images/cyber.jpg",
  },
  {
    slug: "mediation-arbitration",
    href: "/mediation-arbitration",
    short: "Mediation & Arbitration",
    title: "Mediation and Arbitration",
    description:
      "Neutral, considered pathways for resolving financial and contractual disputes.",
    image: "/images/adr.jpg",
  },
] as const

export type Practice = (typeof practices)[number]

export const phone = { display: "+91 9800000037", href: "tel:+919800000037" }
export const emails = ["ioniclegal@gmail.com", "advocate.mkaur@gmail.com"] as const
export const whatsapp = "https://wa.me/919800000037"
export const address = "Flat No 4, Ground Floor, Sunview Apartments, Sector 11, Dwarka"

export const disclaimer =
  "The information provided on this website is for general awareness and informational purposes only and does not constitute legal advice. Legal procedures, rights and remedies depend on the specific facts of each matter and the applicable laws and jurisdiction. Visiting this website or contacting Ionic Legal through this website does not, by itself, establish an advocate-client relationship. Professional legal advice should be obtained after an appropriate review of the individual circumstances."
