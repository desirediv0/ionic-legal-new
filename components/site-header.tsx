"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { useEffect, useState } from "react"
import { ArrowUpRight, Menu, X } from "lucide-react"
import { Logo } from "@/components/logo"
import { phone } from "@/lib/practices"
import { cn } from "@/lib/utils"

const links = [
  { label: "Home", short: "Home", href: "/" },
  { label: "About Us", short: "About Us", href: "/about" },
  {
    label: "Matrimonial & Family Disputes",
    short: "Matrimonial & Family",
    href: "/matrimonial-family-disputes",
  },
  { label: "Criminal", short: "Criminal", href: "/criminal" },
  {
    label: "International Contracts",
    short: "Contracts",
    href: "/international-contracts",
  },
  { label: "Check Bounce", short: "Cheque Bounce", href: "/check-bounce" },
  { label: "Cyber Fraud", short: "Cyber Fraud", href: "/cyber-fraud" },
  {
    label: "Mediation & Arbitration",
    short: "Mediation & Arbitration",
    href: "/mediation-arbitration",
  },
  { label: "Contact", short: "Contact", href: "/contact" },
]

export function SiteHeader() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])
  const pathname = usePathname()
  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href)

  return (
    <header
      className={cn(
        "sticky top-0 z-40 border-b border-line backdrop-blur-md transition-all duration-300",
        scrolled
          ? "bg-white/98 shadow-md shadow-navy/10"
          : "bg-white/90 shadow-sm shadow-navy/5",
      )}
    >
      <div className="hidden h-8 items-center justify-between bg-navy px-5 text-[9px] tracking-[0.18em] text-gold-light sm:flex lg:px-12">
        <span>DWARKA · NEW DELHI</span>
        <span className="hidden md:inline">DISCREET COUNSEL. CONSIDERED RESOLUTION.</span>
        <a href={phone.href} className="text-white hover:text-gold">
          +91 98000 00037
        </a>
      </div>

      <div className="mx-auto flex min-h-16 max-w-[1400px] items-center justify-between gap-6 px-5 lg:min-h-[72px] lg:px-10">
        <Link
          href="/"
          aria-label="Ionic Legal home"
          onClick={() => setOpen(false)}
          className="shrink-0"
        >
          <Logo className="w-48 lg:w-52" priority />
        </Link>

        <nav aria-label="Main navigation" className="hidden items-center gap-5 xl:flex">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              aria-current={isActive(l.href) ? "page" : undefined}
              className={cn(
                "relative py-2 text-[12px] font-medium whitespace-nowrap transition-colors after:absolute after:inset-x-0 after:bottom-0 after:h-px after:origin-left after:scale-x-0 after:bg-gold after:transition-transform hover:after:scale-x-100",
                isActive(l.href)
                  ? "text-gold-dark after:scale-x-100"
                  : "text-slate-700 hover:text-navy",
              )}
            >
              {l.short}
            </Link>
          ))}
        </nav>

        <button
          type="button"
          onClick={() => setOpen(!open)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-nav"
          className="-mr-2 p-2 text-navy xl:hidden"
        >
          {open ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>

      <nav
        id="mobile-nav"
        aria-label="Mobile navigation"
        className={cn(
          "grid overflow-hidden border-line bg-white transition-[grid-template-rows] duration-300 ease-out xl:hidden",
          open ? "grid-rows-[1fr] border-t" : "grid-rows-[0fr]",
        )}
      >
        <div className="min-h-0 overflow-hidden">
          <div className="max-h-[calc(100dvh-68px)] overflow-y-auto px-5 pb-6">
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                tabIndex={open ? 0 : -1}
                aria-current={isActive(l.href) ? "page" : undefined}
                className={cn(
                  "flex items-center justify-between border-b border-line py-4 font-serif text-xl",
                  isActive(l.href) ? "text-gold-dark" : "text-navy",
                )}
              >
                {l.label}
                <ArrowUpRight size={16} className="text-gold" />
              </Link>
            ))}
          </div>
        </div>
      </nav>
    </header>
  )
}
