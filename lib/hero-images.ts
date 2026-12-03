export type HeroImage = { src: string; alt: string; position?: string }

const img = (src: string, alt: string, position?: string): HeroImage => ({
  src,
  alt,
  position,
})

const courthouse = img(
  "/ionic-courthouse.png",
  "Stone courthouse colonnade at dusk",
  "60% center",
)
const library = img(
  "/images/about.jpg",
  "Law library with refined wooden desks and reading lamps",
)
const scales = img("/hero/scales.jpg", "Scales of justice on a desk")
const gavel = img("/images/criminal.jpg", "Judge’s gavel resting on a law book")
const consult = img("/hero/consult.jpg", "Legal expert consulting with a client")
const expert = img("/hero/expert.jpg", "Legal expert explaining a document to a client")
const explain = img(
  "/hero/explain.jpg",
  "Professional explaining document details at a workplace",
)
const family = img(
  "/images/family.jpg",
  "Couple in a family consultation with a counsellor",
)
const familyLaw = img("/hero/familylaw.jpg", "Family law documents on a desk")
const handshake = img(
  "/images/contracts.jpg",
  "Business partners shaking hands over a world map",
)
const signing = img("/hero/signing.jpg", "Two professionals signing a contract")
const southAsian = img(
  "/hero/southasian.jpg",
  "Business professionals signing documents together",
)
const cheque = img(
  "/images/cheque.jpg",
  "Professional reviewing a contract and financial documents",
)
const cyber = img(
  "/images/cyber.jpg",
  "Person working at a laptop in a dark room",
  "left center",
)
const breach = img("/hero/breach.jpg", "Person at a laptop at night in a dark room")
const adr = img("/images/adr.jpg", "Professionals meeting around a large wooden table")

export const heroImages = {
  home: [courthouse, library, gavel, adr],
  about: [library, consult, expert, explain],
  family: [family, familyLaw, explain, consult],
  criminal: [gavel, scales, courthouse, expert],
  contracts: [handshake, signing, southAsian, adr],
  cheque: [cheque, signing, expert, scales],
  cyber: [cyber, breach],
  adr: [adr, southAsian, explain, handshake],
  contact: [library, consult, courthouse],
} satisfies Record<string, HeroImage[]>
