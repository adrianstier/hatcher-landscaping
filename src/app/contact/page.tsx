import type { Metadata } from "next";
import { Reveal } from "@/components/reveal";
import { ContactForm } from "@/components/contact-form";
import { company } from "@/lib/data";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with Hatcher Landscape Construction. Call (805) 319-5786 or fill out our project inquiry form.",
};

export default function ContactPage() {
  return (
    <>
      {/* Header */}
      <section className="bg-navy pt-40 pb-20">
        <div className="container-default">
          <span className="label text-bronze-light">Get in Touch</span>
          <h1 className="mt-4 max-w-2xl font-display text-[clamp(36px,5vw,64px)] font-normal leading-[1.08] text-white">
            Let&apos;s Talk About<br />Your Project
          </h1>
          <p className="mt-6 max-w-lg text-lg leading-relaxed text-white/60">
            Whether you have a clear vision or just a seed of an idea, we&apos;d
            love to hear from you.
          </p>
        </div>
      </section>

      {/* Contact Info + Form */}
      <section className="bg-cloud py-[clamp(60px,8vw,100px)]">
        <div className="container-default grid gap-12 lg:grid-cols-[1fr_1.5fr]">
          {/* Info Column */}
          <Reveal>
            <div className="space-y-10">
              <div>
                <h2 className="font-display text-2xl text-navy">Contact Information</h2>
                <div className="mt-6 space-y-4">
                  <div>
                    <span className="text-xs font-semibold uppercase tracking-wider text-olive">
                      Phone
                    </span>
                    <p className="mt-1">
                      <a
                        href={`tel:${company.contact.phoneRaw}`}
                        className="text-lg font-medium text-navy transition-colors hover:text-bronze"
                      >
                        {company.contact.phone}
                      </a>
                    </p>
                  </div>
                  <div>
                    <span className="text-xs font-semibold uppercase tracking-wider text-olive">
                      Email
                    </span>
                    <p className="mt-1">
                      <a
                        href={`mailto:${company.contact.email}`}
                        className="text-lg font-medium text-navy transition-colors hover:text-bronze"
                      >
                        {company.contact.email}
                      </a>
                    </p>
                  </div>
                  <div>
                    <span className="text-xs font-semibold uppercase tracking-wider text-olive">
                      Address
                    </span>
                    <p className="mt-1 text-navy/70">{company.contact.address.full}</p>
                  </div>
                  <div>
                    <span className="text-xs font-semibold uppercase tracking-wider text-olive">
                      License
                    </span>
                    <p className="mt-1 text-navy/70">
                      #{company.license.number} — {company.license.classification}
                    </p>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="font-display text-xl text-navy">Service Areas</h3>
                <p className="mt-3 text-navy/70">
                  Santa Barbara, Montecito, Carpinteria, Goleta, and Santa Ynez
                  Valley
                </p>
              </div>

              <div>
                <h3 className="font-display text-xl text-navy">Follow Us</h3>
                <div className="mt-3 flex gap-4">
                  <a
                    href={company.social.instagram.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-medium text-bronze transition-colors hover:text-bronze-dark"
                  >
                    Instagram
                  </a>
                  <a
                    href={company.social.linkedin.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-medium text-bronze transition-colors hover:text-bronze-dark"
                  >
                    LinkedIn
                  </a>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Form Column */}
          <Reveal delay={100}>
            <div className="bg-white p-8 md:p-10">
              <h2 className="font-display text-2xl text-navy">Project Inquiry</h2>
              <p className="mt-2 text-sm text-navy/60">
                Tell us about your project and we&apos;ll get back to you within
                one business day.
              </p>
              <ContactForm />
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
