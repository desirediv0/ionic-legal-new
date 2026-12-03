import { cn } from "@/lib/utils"

type EyebrowProps = {
  children: React.ReactNode
  light?: boolean
  className?: string
}

export function Eyebrow({ children, light, className }: EyebrowProps) {
  return (
    <span
      className={cn(
        "flex items-center gap-3 text-[10px] font-semibold tracking-[0.2em] uppercase",
        light ? "text-gold-light" : "text-gold-dark",
        className,
      )}
    >
      {light && <i className="h-px w-6 bg-gold" />}
      {children}
    </span>
  )
}
