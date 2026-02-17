import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/reveal";
import { TestimonialCarousel } from "@/components/testimonial-carousel";
import { company } from "@/lib/data";

export const metadata: Metadata = {
  title: "About",
  description:
    "Meet Ben Hatcher — veteran, UCSB graduate, and founder of Hatcher Landscape Construction. Serving Santa Barbara since 2021.",
};

export default function AboutPage() {
  return (
    <>
      {/* Header */}
      <section className="bg-navy pt-40 pb-20">
        <div className="container-default">
          <span className="label text-bronze-light">Our Story</span>
          <h1 className="mt-4 max-w-2xl font-display text-[clamp(36px,5vw,64px)] font-normal leading-[1.08] text-white">
            Built on Service,<br />Rooted in Santa Barbara
          </h1>
        </div>
      </section>

      {/* Bio Section */}
      <section className="bg-white py-[clamp(60px,8vw,100px)]">
        <div className="container-default grid items-start gap-[clamp(40px,6vw,80px)] lg:grid-cols-[1fr_1.4fr]">
          <Reveal scale>
            <div className="relative">
              <Image
                src="/images/about_10.png"
                alt="Ben Hatcher"
                width={500}
                height={667}
                className="w-full object-cover object-top"
                style={{ aspectRatio: "3/4" }}
              />
              <div className="absolute top-6 -right-4 bg-bronze px-5 py-4 text-center text-white">
                <div className="text-[10px] font-semibold uppercase tracking-[0.2em] opacity-80">
                  Veteran Owned
                </div>
                <div className="font-display text-sm font-medium">
                  U.S. Coast Guard
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal>
            <div>
              <span className="label">Meet the Founder</span>
              <h2 className="mt-4 mb-8 font-display text-[clamp(32px,3.5vw,48px)] text-navy">
                Ben Hatcher
              </h2>

              <div className="max-w-xl space-y-5 text-base leading-relaxed text-navy/70">
                <p>
                  Ben grew up in Spokane, Washington where his love of the outdoors
                  began. At a very early age, he worked at a local nursery and
                  eventually started his own business in high school installing ponds
                  for friends and family. After graduating high school he entered the
                  Coast Guard where he had the opportunity to circumnavigate the world
                  and visit over 30 countries.
                </p>
                <p>
                  After exiting the military he decided to move to Santa Barbara and
                  graduated from the University of California Santa Barbara. Ben wanted
                  to start a company where he was doing more than just executing
                  landscape plans, but more so creating spaces that his clients could
                  enjoy, creating memories for years to come.
                </p>
                <p>
                  Years of hands-on experience between Ben and the Hatcher Landscape
                  crew provides the background to their practical, creative approach to
                  bringing your vision to life.
                </p>
                <p className="text-navy/50 italic">
                  Ben lives in Santa Barbara with his wife and their identical twin boys.
                </p>
              </div>

              {/* Credentials */}
              <div className="mt-10 grid grid-cols-2 gap-6 border-t border-navy/12 pt-10 sm:grid-cols-4">
                <div className="flex flex-col gap-1">
                  <span className="font-display text-2xl font-medium text-navy">20+</span>
                  <span className="text-xs font-medium uppercase tracking-wider text-olive">
                    Years Experience
                  </span>
                </div>
                <div className="flex flex-col gap-1">
                  <span className="font-display text-2xl font-medium text-navy">UCSB</span>
                  <span className="text-xs font-medium uppercase tracking-wider text-olive">
                    Graduate
                  </span>
                </div>
                <div className="flex flex-col gap-1">
                  <span className="font-display text-2xl font-medium text-navy">A+</span>
                  <span className="text-xs font-medium uppercase tracking-wider text-olive">
                    BBB Rating
                  </span>
                </div>
                <div className="flex flex-col gap-1">
                  <span className="font-display text-2xl font-medium text-navy">Top 27%</span>
                  <span className="text-xs font-medium uppercase tracking-wider text-olive">
                    CA Contractors
                  </span>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Values */}
      <section className="bg-cloud py-[clamp(60px,8vw,100px)]">
        <div className="container-default">
          <Reveal className="mb-12 text-center">
            <span className="label">What Drives Us</span>
            <h2 className="mt-4 font-display text-[clamp(28px,3.5vw,44px)] text-navy">
              Our Approach
            </h2>
          </Reveal>
          <div className="grid gap-px sm:grid-cols-2 lg:grid-cols-3">
            {[
              {
                title: "Locally Owned",
                desc: "Veteran owned and locally operated, serving the Santa Barbara community with pride.",
              },
              {
                title: "Water-Wise Design",
                desc: "Specializing in low maintenance, water-wise landscapes that are both beautiful and sustainable.",
              },
              {
                title: "Collaborative Process",
                desc: "On-site design collaboration to create a landscape plan that best fits your needs and vision.",
              },
              {
                title: "20+ Years Experience",
                desc: "Local knowledge, expertise, and creative vision developed over two decades of landscape work.",
              },
              {
                title: "Licensed & Insured",
                desc: `C27 Landscaping License #${company.license.number}, active through ${company.license.expires.split(",")[0]}, 2027.`,
              },
              {
                title: "Quality Guaranteed",
                desc: "A+ BBB rating, 5-star BuildZoom reviews, and a growing portfolio of satisfied clients.",
              },
            ].map((value, i) => (
              <Reveal key={value.title} delay={(i % 3) * 100}>
                <div className="bg-white p-8">
                  <h3 className="font-display text-xl font-medium text-navy">
                    {value.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-navy/60">
                    {value.desc}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="bg-navy py-[clamp(60px,8vw,100px)]">
        <div className="container-narrow">
          <Reveal className="mb-12 text-center">
            <span className="label text-bronze-light">Client Experiences</span>
            <h2 className="mt-4 font-display text-[clamp(28px,3.5vw,44px)] text-white">
              What Our Clients Say
            </h2>
          </Reveal>
          <Reveal delay={200}>
            <TestimonialCarousel />
          </Reveal>
        </div>
      </section>

      {/* Service Areas */}
      <section className="bg-white py-16 text-center">
        <div className="container-narrow">
          <span className="label">Proudly Serving</span>
          <p className="mt-4 font-display text-2xl text-navy">
            Santa Barbara &middot; Montecito &middot; Carpinteria &middot;
            Goleta &middot; Santa Ynez Valley
          </p>
          <Link
            href="/contact"
            className="mt-8 inline-flex bg-bronze px-9 py-4 font-body text-sm font-medium uppercase tracking-wider text-white transition-all duration-400 hover:-translate-y-0.5 hover:bg-bronze-dark"
          >
            Get in Touch
          </Link>
        </div>
      </section>
    </>
  );
}
