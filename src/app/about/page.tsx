import type { Metadata } from "next";
import Image from "next/image";
import { company, testimonials } from "@/lib/data";
import { PageLead, ArrowLink, InquiryBand } from "@/components/editorial";
export const metadata: Metadata = {
  title: "Ben Hatcher & Our Story",
  description:
    "Meet Ben Hatcher, Coast Guard veteran, UCSB graduate and founder of Hatcher Landscape Construction in Santa Barbara.",
  alternates: { canonical: "/about" },
};
export default function AboutPage() {
  return (
    <>
      <PageLead
        label="Our story"
        title={
          <>
            Local roots.
            <br />
            Hands-on work.
          </>
        }
      >
        <p>
          A veteran-owned landscape construction company in Santa Barbara,
          founded by Ben Hatcher.
        </p>
      </PageLead>
      <section className="shell founder-grid pb-24">
        <div className="founder-photo">
          <Image
            src="/images/about_10.png"
            alt="Ben Hatcher, founder of Hatcher Landscape Construction"
            fill
            priority
            sizes="(min-width:768px) 40vw,90vw"
          />
        </div>
        <div className="founder-copy">
          <p className="eyebrow">Meet Ben</p>
          <h2 className="editorial-heading">
            From the nursery
            <br />
            to the Coast Guard.
            <br />
            Then Santa Barbara.
          </h2>
          {company.owner.bio.split("\n\n").map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>
      </section>
      <section className="craft-section">
        <div className="shell craft-grid">
          <div>
            <p className="eyebrow">Working together</p>
            <h2 className="editorial-heading mt-6">
              On your property.
              <br />
              Around your needs.
            </h2>
          </div>
          <div>
            <p className="text-lg leading-9">{company.homepageCopy}</p>
            <div className="mt-8 border-t border-navy/25 pt-6">
              <p className="eyebrow">C27 Landscaping</p>
              <p className="mt-2">License #{company.license.number}</p>
            </div>
            <ArrowLink href="/services">What we do</ArrowLink>
          </div>
        </div>
      </section>
      <section className="section-space shell">
        <div className="section-top">
          <div>
            <p className="eyebrow">From our clients</p>
            <h2>
              The experience
              <br />
              of working together.
            </h2>
          </div>
        </div>
        <div className="grid gap-12 md:grid-cols-2">
          {testimonials.map((t) => (
            <figure key={t.author} className="border-t border-navy/25 pt-7">
              <blockquote className="font-display text-xl leading-9">
                “{t.text}”
              </blockquote>
              <figcaption className="eyebrow mt-6">
                {t.author}
                {t.source === "BuildZoom" ? " · BuildZoom" : ""}
              </figcaption>
            </figure>
          ))}
        </div>
      </section>
      <InquiryBand title="Let’s talk about your place." />
    </>
  );
}
