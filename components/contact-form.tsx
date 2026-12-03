"use client"

import { FormEvent, useState } from "react"
import { ArrowUpRight } from "lucide-react"
import { btn } from "@/lib/styles"

const practiceOptions = [
  "Matrimonial & Family Disputes",
  "Criminal Defense",
  "International Contracts",
  "Cheque Bounce",
  "Cyber Fraud",
  "Mediation & Arbitration",
  "Other",
]

const field =
  "w-full border border-input bg-white px-3.5 py-3 text-sm text-foreground outline-none transition focus:border-gold focus:ring-2 focus:ring-gold/20"
const label = "flex flex-col gap-2 text-xs font-medium text-navy"

export function ContactForm() {
  const [message, setMessage] = useState("")

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    if (!form.reportValidity()) return
    const data = new FormData(form)
    const subject = encodeURIComponent(`Website inquiry — ${data.get("practice")}`)
    const body = encodeURIComponent(
      `Name: ${data.get("name")}\nEmail: ${data.get("email")}\nPhone: ${data.get("phone")}\nPractice area: ${data.get("practice")}\n\n${data.get("message")}`,
    )
    setMessage(
      "Your email app will open with the inquiry ready to send. Your message has not been sent until you press Send.",
    )
    window.location.href = `mailto:ioniclegal@gmail.com?subject=${subject}&body=${body}`
  }

  return (
    <form className="flex flex-col gap-5" onSubmit={submit}>
      <div className="grid gap-5 sm:grid-cols-2">
        <label className={label}>
          Full Name
          <input
            className={field}
            name="name"
            autoComplete="name"
            placeholder="Your name"
            required
          />
        </label>
        <label className={label}>
          Email Address
          <input
            className={field}
            name="email"
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            required
          />
        </label>
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <label className={label}>
          Phone Number
          <input
            className={field}
            name="phone"
            type="tel"
            autoComplete="tel"
            placeholder="+91"
            required
          />
        </label>
        <label className={label}>
          Practice Area
          <select className={field} name="practice" required defaultValue="">
            <option value="" disabled>
              Select a practice
            </option>
            {practiceOptions.map((p) => (
              <option key={p}>{p}</option>
            ))}
          </select>
        </label>
      </div>
      <label className={label}>
        Your Message
        <textarea
          className={`${field} resize-y`}
          name="message"
          rows={5}
          placeholder="How may we assist you?"
          required
        />
      </label>
      <button
        className={`${btn.dark} w-full cursor-pointer sm:w-auto sm:self-start`}
        type="submit"
      >
        Submit Inquiry <ArrowUpRight size={16} />
      </button>
      <p className="text-xs leading-relaxed text-slate-600" role="status">
        {message ||
          "This form prepares an email in your email application; it does not transmit or store your information."}
      </p>
    </form>
  )
}
