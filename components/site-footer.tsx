import Link from "next/link"
import { Mail, MapPin, Phone } from "lucide-react"
import { Logo } from "@/components/logo"
import { address, emails, phone, practices } from "@/lib/practices"

const heading =
  "mb-4 block border-b border-gold/40 pb-2 text-[11px] font-semibold tracking-[0.2em] text-gold-dark uppercase"
const link =
  "inline-block py-1 text-sm text-slate-700 transition-colors hover:text-gold-dark"

export function SiteFooter() {
  return (
    <footer className="border-t-2 border-gold bg-white text-navy">
      <div className="mx-auto grid max-w-7xl gap-8 px-5 py-8 sm:grid-cols-2 sm:px-8 lg:grid-cols-[1.25fr_.7fr_1.1fr_1.2fr] lg:gap-10 lg:px-12 lg:py-9">
        <div>
          <Link href="/" aria-label="Ionic Legal home" className="inline-block">
            <Logo className="w-52" />
          </Link>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-slate-600">
            Thoughtful legal guidance. Strategic representation. Trusted resolution.
          </p>
          <span className="mt-4 block text-[11px] font-semibold tracking-[0.22em] text-gold-dark">
            YOUR LEGAL PARTNER, ALWAYS
          </span>
        </div>

        <nav aria-label="Quick links">
          <span className={heading}>Quick Links</span>
          <ul>
            {[
              ["Home", "/"],
              ["About Us", "/about"],
              ["Contact", "/contact"],
            ].map(([label, href]) => (
              <li key={href}>
                <Link className={link} href={href}>
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Practice areas">
          <span className={heading}>Practice Areas</span>
          <ul>
            {practices.map((p) => (
              <li key={p.slug}>
                <Link className={link} href={p.href}>
                  {p.short}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <span className={heading}>Contact</span>
          <ul className="space-y-2.5 text-sm text-slate-700">
            <li className="flex gap-3">
              <Phone size={16} className="mt-0.5 shrink-0 text-gold-dark" />
              <a className="transition-colors hover:text-gold-dark" href={phone.href}>
                {phone.display}
              </a>
            </li>
            {emails.map((e) => (
              <li key={e} className="flex gap-3">
                <Mail size={16} className="mt-0.5 shrink-0 text-gold-dark" />
                <a
                  className="break-all transition-colors hover:text-gold-dark"
                  href={`mailto:${e}`}
                >
                  {e}
                </a>
              </li>
            ))}
            <li className="flex gap-3">
              <MapPin size={16} className="mt-0.5 shrink-0 text-gold-dark" />
              <address className="leading-relaxed text-slate-600 not-italic">
                {address.toUpperCase()}
              </address>
            </li>
          </ul>
        </div>
      </div>

      <div className="bg-navy">
        <div className="mx-auto flex max-w-7xl flex-col gap-1 px-5 py-4 text-xs text-slate-300 sm:flex-row sm:justify-between sm:px-8 lg:px-12">
          <span>© 2026 Ionic Legal. All Rights Reserved.</span>
          <span>Professional Integrity · Client Discretion</span>
        </div>
      </div>
    </footer>
  )
}
