import type { Metadata } from "next";
import Link from "next/link";
import { Reveal } from "@/components/reveal";
import { company } from "@/lib/data";

export const metadata: Metadata = {
  title: "Water-Wise Rebate Program",
  description:
    "Santa Barbara Sustainable Lawn Replacement Rebate — save water, save money. Hatcher Landscape handles the entire process.",
};

const rebate = company.rebateProgram;

export default function WaterWiseRebatePage() {
  return (
    <>
      {/* Header */}
      <section className="bg-navy pt-40 pb-20">
        <div className="container-default">
          <span className="label text-bronze-light">Save Water, Save Money</span>
          <h1 className="mt-4 max-w-3xl font-display text-[clamp(36px,5vw,60px)] font-normal leading-[1.08] text-white">
            {rebate.heading}
          </h1>
        </div>
      </section>

      {/* Content */}
      <section className="bg-white py-[clamp(60px,8vw,100px)]">
        <div className="container-default max-w-3xl">
          <Reveal>
            <div className="space-y-8">
              <p className="text-lg leading-relaxed text-navy/70">
                {rebate.description}
              </p>

              {/* Rebate Amount */}
              <div className="bg-cloud p-8">
                <h2 className="font-display text-2xl text-navy">Rebate Amount</h2>
                <p className="mt-3 text-3xl font-display font-medium text-bronze">
                  {rebate.rebateAmount}
                </p>
                <div className="mt-6 space-y-3">
                  <p className="text-sm text-navy/70">
                    <strong className="text-navy">Single Family:</strong>{" "}
                    {rebate.caps.singleFamily}
                  </p>
                  <p className="text-sm text-navy/70">
                    <strong className="text-navy">Commercial:</strong>{" "}
                    {rebate.caps.commercial}
                  </p>
                </div>
              </div>

              {/* What We Do */}
              <div>
                <h2 className="font-display text-2xl text-navy">
                  What We Handle for You
                </h2>
                <ul className="mt-4 space-y-3">
                  {rebate.services.map((service) => (
                    <li
                      key={service}
                      className="flex items-start gap-3 text-base text-navy/70"
                    >
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-bronze" />
                      {service}
                    </li>
                  ))}
                </ul>
              </div>

              <p className="text-base leading-relaxed text-navy/70">
                {rebate.promoText}
              </p>

              <Link
                href="/contact"
                className="inline-flex bg-bronze px-9 py-4 font-body text-sm font-medium uppercase tracking-wider text-white transition-all duration-400 hover:-translate-y-0.5 hover:bg-bronze-dark"
              >
                Get Started with Your Rebate
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
