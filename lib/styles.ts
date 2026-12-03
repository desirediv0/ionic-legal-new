const btnBase =
  "inline-flex min-h-12 items-center justify-center gap-3 px-6 text-xs font-medium tracking-wider transition-colors duration-200"

export const btn = {
  gold: `${btnBase} bg-gold text-navy hover:bg-gold-light`,
  dark: `${btnBase} bg-navy text-white hover:bg-navy-2`,
  outline: `${btnBase} border border-white/40 text-white hover:border-gold hover:text-gold`,
}

export const container = "mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-12"

export const prose = {
  root: "space-y-5 text-sm leading-loose text-[#4f4f4f] sm:text-[15px]",
  h2: "font-serif text-navy pt-4 text-3xl leading-tight tracking-tight sm:text-4xl",
  quote:
    "font-serif text-navy border-gold border-l-2 py-2 pl-5 text-2xl leading-snug italic sm:text-3xl",
}
