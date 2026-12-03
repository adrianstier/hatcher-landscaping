"use client";

import { useState, type FormEvent } from "react";
import { useSearchParams } from "next/navigation";
import { company } from "@/lib/data";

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
  const [area, setArea] = useState("");
  const [timing, setTiming] = useState("");
  const reference = useSearchParams().get("project")?.slice(0, 100) || "";
  const [emailDraft, setEmailDraft] = useState("");

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const body = `Name: ${name.trim()}\nEmail: ${email.trim()}\nPhone: ${phone.trim()}\nProject type: ${projectType || "Not specified"}\nProperty area: ${area.trim() || "Not specified"}\nTiming: ${timing.trim() || "Not specified"}\nProject reference: ${reference || "None"}\n\n${message.trim()}`;
    setEmailDraft(
      `mailto:${company.contact.email}?subject=${encodeURIComponent("Landscape project inquiry")}&body=${encodeURIComponent(body)}`,
    );
  }

  const inputClass =
    "w-full border border-navy/12 bg-cloud-warm px-4 py-3 font-body text-sm text-navy placeholder:text-navy/75 focus:border-navy transition-colors";

  return (
    <form
      onSubmit={handleSubmit}
      onChange={() => setEmailDraft("")}
      className="mt-6 space-y-5"
      aria-describedby="inquiry-help"
    >
      <p id="inquiry-help" className="text-sm leading-relaxed text-navy/80">
        This form prepares an email. It does not send or save your inquiry.
        Review and send it in your email app, or call{" "}
        <a className="underline" href={`tel:${company.contact.phoneRaw}`}>
          {company.contact.phone}
        </a>
        .
      </p>
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="name"
            className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-olive"
          >
            Name *
          </label>
          <input
            id="name"
            autoComplete="name"
            maxLength={100}
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your full name"
            className={inputClass}
          />
        </div>
        <div>
          <label
            htmlFor="phone"
            className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-olive"
          >
            Phone *
          </label>
          <input
            id="phone"
            autoComplete="tel"
            maxLength={40}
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
        <label
          htmlFor="email"
          className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-olive"
        >
          Email *
        </label>
        <input
          id="email"
          autoComplete="email"
          maxLength={254}
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@example.com"
          className={inputClass}
        />
      </div>

      <div>
        <label
          htmlFor="projectType"
          className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-olive"
        >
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

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="area"
            className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-olive"
          >
            Property area
          </label>
          <input
            id="area"
            autoComplete="address-level2"
            maxLength={100}
            value={area}
            onChange={(e) => setArea(e.target.value)}
            placeholder="City or neighborhood"
            className={inputClass}
          />
        </div>
        <div>
          <label
            htmlFor="timing"
            className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-olive"
          >
            Timing (optional)
          </label>
          <input
            id="timing"
            maxLength={100}
            value={timing}
            onChange={(e) => setTiming(e.target.value)}
            placeholder="When are you considering?"
            className={inputClass}
          />
        </div>
      </div>
      {reference && (
        <p className="text-sm">Project that caught your eye: {reference}</p>
      )}
      <div>
        <label
          htmlFor="message"
          className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-olive"
        >
          Tell Us About Your Project
        </label>
        <textarea
          id="message"
          maxLength={1200}
          rows={5}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Describe your vision, timeline, and any specific needs..."
          className={`${inputClass} resize-none`}
        />
      </div>

      <button
        type="submit"
        className="w-full bg-sand px-9 py-4 font-body text-sm font-medium uppercase tracking-wider text-navy transition-all duration-400 hover:-translate-y-0.5 hover:bg-white sm:w-auto"
      >
        Prepare Email
      </button>
      {emailDraft && (
        <div
          role="status"
          className="border-l-2 border-navy bg-cloud p-5 text-sm leading-relaxed"
        >
          <p>Your email is ready to review. Nothing has been sent.</p>
          <a
            href={emailDraft}
            className="mt-3 inline-flex min-h-11 items-center font-semibold underline"
          >
            Open email app
          </a>
          <p className="mt-2">
            If your email app does not open, email{" "}
            <a className="underline" href={`mailto:${company.contact.email}`}>
              {company.contact.email}
            </a>{" "}
            directly. Your details remain in the form above.
          </p>
        </div>
      )}
    </form>
  );
}
