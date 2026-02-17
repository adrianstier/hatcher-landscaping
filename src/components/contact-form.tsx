"use client";

import { useState, type FormEvent } from "react";

const SERVICE_OPTIONS = [
  "Hardscape",
  "Softscape & Planting",
  "Outdoor Lighting",
  "Irrigation & Drainage",
  "Artificial Turf",
  "Demolition & Excavation",
  "Hauling",
  "Full Landscape Renovation",
  "Other",
] as const;

export function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [projectType, setProjectType] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    // In production, this would POST to an API route
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="mt-8 text-center">
        <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-olive/10">
          <svg className="h-8 w-8 text-olive" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h3 className="font-display text-2xl text-navy">Thank You!</h3>
        <p className="mt-2 text-navy/60">
          We&apos;ve received your inquiry and will get back to you within one
          business day.
        </p>
      </div>
    );
  }

  const inputClass =
    "w-full border border-navy/12 bg-cloud-warm px-4 py-3 font-body text-sm text-navy placeholder:text-navy/40 focus:border-bronze focus:outline-none transition-colors";

  return (
    <form onSubmit={handleSubmit} className="mt-6 space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-olive">
            Name *
          </label>
          <input
            id="name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your full name"
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor="phone" className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-olive">
            Phone *
          </label>
          <input
            id="phone"
            type="tel"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="(805) 000-0000"
            className={inputClass}
          />
        </div>
      </div>

      <div>
        <label htmlFor="email" className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-olive">
          Email *
        </label>
        <input
          id="email"
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@example.com"
          className={inputClass}
        />
      </div>

      <div>
        <label htmlFor="projectType" className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-olive">
          Project Type
        </label>
        <select
          id="projectType"
          value={projectType}
          onChange={(e) => setProjectType(e.target.value)}
          className={`${inputClass} appearance-none`}
        >
          <option value="">Select a service...</option>
          {SERVICE_OPTIONS.map((opt) => (
            <option key={opt} value={opt}>
              {opt}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="message" className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-olive">
          Tell Us About Your Project
        </label>
        <textarea
          id="message"
          rows={5}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Describe your vision, timeline, and any specific needs..."
          className={`${inputClass} resize-none`}
        />
      </div>

      <button
        type="submit"
        className="w-full bg-bronze px-9 py-4 font-body text-sm font-medium uppercase tracking-wider text-white transition-all duration-400 hover:-translate-y-0.5 hover:bg-bronze-dark sm:w-auto"
      >
        Send Inquiry
      </button>
    </form>
  );
}
