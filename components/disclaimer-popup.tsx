"use client"

import { useEffect, useRef } from "react"
import { Check, X } from "lucide-react"
import { btn } from "@/lib/styles"
import { disclaimer } from "@/lib/practices"

const points = disclaimer.split(/(?<=\.)\s+/)

/**
 * Opens on every full page load (first visit, return visit or reload).
 * It lives in the root layout, so moving between pages does not reopen it.
 */
export function DisclaimerPopup() {
  const ref = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const dialog = ref.current
    if (dialog && !dialog.open) dialog.showModal()
  }, [])

  const close = () => ref.current?.close()

  return (
    <dialog
      ref={ref}
      aria-labelledby="disclaimer-popup-title"
      aria-describedby="disclaimer-popup-text"
      className="m-auto max-h-[90dvh] w-[calc(100%-2rem)] max-w-2xl flex-col border-t-4 border-gold bg-white p-0 text-navy shadow-2xl backdrop:bg-navy/80 backdrop:backdrop-blur-sm open:flex open:animate-in open:duration-300 open:fade-in-0 open:zoom-in-95"
    >
      <div className="flex items-start justify-between gap-4 border-b border-line px-5 py-4 sm:px-8 sm:py-6">
        <div>
          <p className="text-[11px] font-semibold tracking-[0.25em] text-gold-dark uppercase">
            Ionic Legal
          </p>
          <h2
            id="disclaimer-popup-title"
            className="mt-1 font-serif text-3xl font-medium sm:text-4xl"
          >
            Disclaimer
          </h2>
        </div>
        <button
          type="button"
          onClick={close}
          aria-label="Close disclaimer"
          className="-mr-2 grid size-10 shrink-0 cursor-pointer place-items-center text-slate-500 transition hover:text-navy"
        >
          <X size={20} />
        </button>
      </div>

      <div
        id="disclaimer-popup-text"
        className="min-h-0 flex-1 overflow-y-auto px-5 py-5 sm:px-8 sm:py-6"
      >
        <p className="font-serif text-lg leading-snug sm:text-xl">
          Please read the following before using this website.
        </p>
        <ul className="mt-4 space-y-3">
          {points.map((point) => (
            <li
              key={point}
              className="flex items-start gap-3 text-sm leading-relaxed text-slate-700"
            >
              <Check size={16} className="mt-1 shrink-0 text-gold-dark" />
              {point}
            </li>
          ))}
        </ul>
      </div>

      <div className="border-t border-line bg-paper px-5 py-4 sm:flex sm:justify-end sm:px-8">
        <button
          type="button"
          onClick={close}
          autoFocus
          className={`${btn.dark} w-full cursor-pointer justify-center sm:w-auto`}
        >
          I Understand
        </button>
      </div>
    </dialog>
  )
}
