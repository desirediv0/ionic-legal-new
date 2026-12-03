import Image from "next/image"
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react"
import { ContactForm } from "@/components/contact-form"
import { PageHero } from "@/components/page-hero"
import { heroImages } from "@/lib/hero-images"
import { Eyebrow } from "@/components/eyebrow"

export const metadata = {
  title: "Contact Ionic Legal | Dwarka",
  description:
    "Contact Ionic Legal in Dwarka for thoughtful legal guidance. Call, email or prepare an inquiry.",
}

const detail = "flex gap-4"
const detailLabel = "text-[10px] tracking-[0.17em] text-gold-dark"
const detailLink = "text-sm text-navy hover:text-gold-dark break-all"

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="GET IN TOUCH"
        title="Let’s Discuss Your"
        accent="Legal Concerns."
        description="Connect with Ionic Legal to discuss your concerns and understand the available legal pathways."
        crumb="Contact"
        primary={{ text: "Call Now", href: "tel:+919800000037" }}
        secondary={{ text: "WhatsApp Us", href: "https://wa.me/919800000037" }}
        images={heroImages.contact}
      />

      <section className="mx-auto grid max-w-6xl gap-8 px-5 py-7 sm:px-8 sm:py-9 lg:grid-cols-[.8fr_1.2fr] lg:gap-14 lg:py-11">
        <div>
          <Eyebrow>Our office</Eyebrow>
          <h2 className="mt-3 mb-6 font-serif text-3xl leading-tight tracking-tight text-navy sm:text-4xl">
            Here when
            <br />
            <em className="text-gold">you need clarity.</em>
          </h2>

          <div className="space-y-5">
            <div className={detail}>
              <Phone size={18} className="mt-1 shrink-0 text-gold" />
              <div className="flex flex-col gap-1.5">
                <span className={detailLabel}>PHONE</span>
                <a className={detailLink} href="tel:+919800000037">
                  +91 9800000037
                </a>
              </div>
            </div>
            <div className={detail}>
              <Mail size={18} className="mt-1 shrink-0 text-gold" />
              <div className="flex flex-col gap-1.5">
                <span className={detailLabel}>EMAIL</span>
                <a className={detailLink} href="mailto:ioniclegal@gmail.com">
                  ioniclegal@gmail.com
                </a>
                <a className={detailLink} href="mailto:advocate.mkaur@gmail.com">
                  advocate.mkaur@gmail.com
                </a>
              </div>
            </div>
            <div className={detail}>
              <MapPin size={18} className="mt-1 shrink-0 text-gold" />
              <div className="flex flex-col gap-1.5">
                <span className={detailLabel}>OFFICE ADDRESS</span>
                <p className="text-sm leading-relaxed text-navy">
                  Flat No 4, Ground Floor, Sunview Apartments, Sector 11, Dwarka
                </p>
              </div>
            </div>
          </div>

          <a
            className="mt-6 inline-flex items-center gap-3 bg-[#25D366] px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-[#1ebe5b]"
            href="https://wa.me/919800000037"
            target="_blank"
            rel="noreferrer"
          >
            <Image src="/whatsapp.png" alt="" width={28} height={28} className="size-7" />
            Chat on WhatsApp
          </a>
          <p className="mt-6 max-w-xs text-xs leading-relaxed text-slate-500">
            A map is not shown because the precise office location has not been
            independently verified.
          </p>
        </div>

        <div className="bg-paper p-5 sm:p-8">
          <Eyebrow>Send an inquiry</Eyebrow>
          <h2 className="mt-3 mb-6 font-serif text-2xl tracking-tight text-navy sm:text-4xl">
            How may we assist?
          </h2>
          <ContactForm />
        </div>
      </section>
    </>
  )
}
