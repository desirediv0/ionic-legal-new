import Image from "next/image"
import { cn } from "@/lib/utils"

/**
 * Shows the wordmark area of the official logo file, unaltered.
 * The source artwork is a dark plate (navy lettering on near-black), so it is
 * presented as an intentional brand plate with a fine gold frame.
 */
export function Logo({
  className,
  priority,
}: {
  className?: string
  priority?: boolean
}) {
  return (
    <div
      className={cn("relative aspect-[1270/460] overflow-hidden ring-gold/50", className)}
    >
      <Image
        src="/logo.png"
        alt="Ionic Legal — Your legal partner, always"
        width={1536}
        height={1024}
        priority={priority}
        className="absolute top-[-26.1%] left-[-11.8%] h-auto w-[121%] max-w-none"
      />
    </div>
  )
}
