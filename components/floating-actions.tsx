import Image from "next/image"
import { Phone } from "lucide-react"
import { phone, whatsapp } from "@/lib/practices"

export function FloatingActions() {
  return (
    <div className="fixed right-4 bottom-4 z-50 flex flex-col items-center gap-3 sm:right-6 sm:bottom-6">
      <a
        href={phone.href}
        aria-label="Call Ionic Legal"
        className="flex size-12 items-center justify-center rounded-full bg-navy text-gold shadow-lg ring-1 shadow-navy/30 ring-gold/50 transition-transform hover:scale-110 md:hidden"
      >
        <Phone size={20} />
      </a>
      <a
        href={whatsapp}
        target="_blank"
        rel="noreferrer"
        aria-label="Chat with Ionic Legal on WhatsApp"
        className="block transition-transform duration-200 hover:scale-110"
      >
        <Image
          src="/whatsapp.png"
          alt=""
          width={64}
          height={64}
          className="size-14 drop-shadow-lg sm:size-16"
        />
      </a>
    </div>
  )
}
