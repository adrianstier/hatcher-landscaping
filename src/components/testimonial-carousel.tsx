"use client";

import { useState } from "react";
import { testimonials } from "@/lib/data";

export function TestimonialCarousel() {
  const [current, setCurrent] = useState(0);
  const fading = false;
  const goTo = (index: number) => setCurrent(index);

  const t = testimonials[current];

  return (
    <div className="text-center" aria-label="Client testimonials">
      <div
        className="font-display text-[120px] leading-none text-bronze opacity-20"
        aria-hidden="true"
      >
        &ldquo;
      </div>

      <p
        aria-live="polite"
        className={`mx-auto max-w-3xl font-display text-xl leading-relaxed italic text-white/90 transition-opacity duration-300 md:text-2xl lg:text-[30px] lg:leading-[1.5] ${
          fading ? "opacity-0" : "opacity-100"
        }`}
      >
        {t.text}
      </p>

      <div className="mx-auto mt-8 mb-5 h-px w-10 bg-bronze" />

      <p
        className={`font-body text-sm font-medium uppercase tracking-wider text-white/75 transition-opacity duration-300 ${
          fading ? "opacity-0" : "opacity-100"
        }`}
      >
        {t.author}
      </p>

      <div className="mt-12 flex justify-center gap-2.5">
        {testimonials.map((_, i) => (
          <button
            key={i}
            onClick={() => goTo(i)}
            aria-label={`Testimonial ${i + 1}`}
            aria-pressed={i === current}
            className={`h-11 w-11 rounded-full border transition-all duration-400 ${
              i === current
                ? "border-bronze bg-bronze"
                : "border-white/30 bg-transparent hover:border-white/60"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
