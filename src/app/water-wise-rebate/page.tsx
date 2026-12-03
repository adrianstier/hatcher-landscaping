import type { Metadata } from "next";
import Image from "next/image";
import { PageLead, InquiryBand } from "@/components/editorial";
export const metadata: Metadata = {
  title: "Santa Barbara Water-Wise Rebate Guide",
  description:
    "Start with City approval before replacing your lawn. A practical guide to the Santa Barbara Sustainable Lawn Replacement Rebate.",
  alternates: { canonical: "/water-wise-rebate" },
};
export default function RebatePage() {
  return (
    <>
      <PageLead
        label="A local resource · Checked December 2, 2026"
        title={
          <>
            Less lawn.
            <br />
            More possibility.
          </>
        }
      >
        <p>
          Planning a water-wise garden? Check the City of Santa Barbara’s
          requirements before removing any lawn.
        </p>
      </PageLead>
      <section className="shell rebate-layout">
        <aside className="rebate-stat">
          <p className="eyebrow">Lawn replacement</p>
          <strong>$2</strong>
          <p className="leading-8">
            per eligible square foot.
            <br />
            Up to $1,500 for single-family and small multi-family residential
            properties.
          </p>
          <a
            className="editorial-link mt-5"
            href="https://santabarbaraca.gov/LawnRebate"
          >
            Check current City terms <span aria-hidden="true">↗</span>
          </a>
        </aside>
        <div>
          <div className="rebate-step">
            <p className="eyebrow">Before construction</p>
            <h2>Get approval first.</h2>
            <p>
              Submit the City’s eligibility request with photographs. Wait for
              the application appointment and written authorization before
              starting work or removing lawn.
            </p>
          </div>
          <div className="rebate-step">
            <p className="eyebrow">Plan the landscape</p>
            <h2>Choose eligible planting and irrigation.</h2>
            <p>
              The program requires water-wise plants and changes to irrigation.
              Artificial turf and patios do not qualify as replacement
              landscaping in the rebated area. Confirm the full requirements
              with City staff.
            </p>
          </div>
          <div className="rebate-step">
            <p className="eyebrow">After the work</p>
            <h2>Keep the documents and photographs.</h2>
            <p>
              Complete the work and request reimbursement within 120 days of
              authorization. The City determines eligibility and payment. Other
              property types and rain-garden projects have different limits.
            </p>
          </div>
          <p className="text-sm leading-7 border-t border-navy/25 pt-5">
            Source:{" "}
            <a
              className="underline underline-offset-4"
              href="https://santabarbaraca.gov/LawnRebate"
            >
              City of Santa Barbara Sustainable Lawn Replacement Rebate
            </a>
            . Confirm available funding and current terms directly with the
            City.
          </p>
        </div>
      </section>
      <section
        className="shell garden-inspiration"
        aria-labelledby="garden-inspiration-title"
      >
        <div className="inspiration-intro">
          <p className="eyebrow">Garden inspiration</p>
          <h2 id="garden-inspiration-title">
            Planting, stone
            <br />
            and room to grow.
          </h2>
          <p>
            Explore different ways to bring planting into a front garden. These
            reference photographs are not Hatcher projects or examples of
            approved rebate installations.
          </p>
        </div>
        <div className="inspiration-grid">
          {[
            {
              src: "water-wise-garden",
              alt: "Succulents, shrubs and boulders arranged beside a paved front entrance",
              label: "Layers of planting",
              credit: "Simone",
            },
            {
              src: "dry-creek-garden",
              alt: "A dry creek bed of rounded stones bordered by purple and yellow flowers",
              label: "A stone-lined garden",
              credit: "Simone",
            },
            {
              src: "california-front-garden",
              alt: "A California house with tiled steps and planting cascading over low garden walls",
              label: "A planted approach",
              credit: "Roger Sloan",
            },
          ].map((photo) => (
            <figure key={photo.src}>
              <div className="inspiration-photo">
                <Image
                  src={`/images/stock/${photo.src}.webp`}
                  alt={photo.alt}
                  fill
                  sizes="(min-width: 768px) 30vw, 90vw"
                />
              </div>
              <figcaption>
                <span>{photo.label}</span>
                <small>{photo.credit} / Adobe Stock</small>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>
      <InquiryBand title="Planning a water-wise garden?" />
    </>
  );
}
