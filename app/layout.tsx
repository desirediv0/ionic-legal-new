import { Analytics } from "@vercel/analytics/next"
import type { Metadata } from "next"
import { Cormorant_Garamond, Inter } from "next/font/google"
import "./globals.css"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { Disclaimer } from "@/components/disclaimer"
import { DisclaimerPopup } from "@/components/disclaimer-popup"
import { FloatingActions } from "@/components/floating-actions"

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
})
const inter = Inter({ subsets: ["latin"], variable: "--font-inter" })

export const metadata: Metadata = {
  title: "Ionic Legal | Your Legal Partner, Always",
  description:
    "Thoughtful legal guidance, strategic representation and trusted resolution across family, criminal, commercial and dispute resolution matters.",
  generator: "Ionic Legal",
  openGraph: {
    title: "Ionic Legal | Your Legal Partner, Always",
    description:
      "Thoughtful legal guidance. Strategic representation. Trusted resolution.",
    type: "website",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${cormorant.variable} ${inter.variable}`}>
      <body className="antialiased">
        <SiteHeader />
        <main>{children}</main>
        <Disclaimer />
        <SiteFooter />
        <FloatingActions />
        <DisclaimerPopup />
        {process.env.NODE_ENV === "production" && <Analytics />}
      </body>
    </html>
  )
}
