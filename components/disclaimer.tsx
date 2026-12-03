import { Eyebrow } from "@/components/eyebrow"
import { disclaimer } from "@/lib/practices"

export function Disclaimer() {
  return (
    <aside
      aria-label="Disclaimer"
      className="border-t border-gold bg-paper px-5 py-6 sm:px-8 lg:px-12"
    >
      <div className="mx-auto max-w-5xl">
        <Eyebrow>Disclaimer</Eyebrow>
        <p className="mt-2 text-xs leading-relaxed text-slate-600 sm:text-[13px]">
          {disclaimer}
        </p>
      </div>
    </aside>
  )
}
