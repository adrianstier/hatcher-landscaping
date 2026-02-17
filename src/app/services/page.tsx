import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/reveal";
import { services } from "@/lib/data";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Full-service landscape construction in Santa Barbara — hardscape, softscape, outdoor lighting, irrigation, drainage, planting, artificial turf, and more.",
};

const serviceImages: Record<string, string> = {
  hardscape: "/images/new-projects_121.jpg",
  softscape: "/images/services_14.jpg",
  "outdoor-lighting": "/images/new-outdoor-lighting_14.jpg",
  irrigation: "/images/services_16.jpg",
  drainage: "/images/services_17.jpg",
  planting: "/images/new-projects_107.jpg",
  "artificial-grass-installation": "/images/new-projects_130.jpg",
  "garden-paths-and-walkways": "/images/new-projects_116.jpg",
  mulch: "/images/services_18.jpg",
  demolition: "/images/projects_60.jpg",
  excavation: "/images/services_20.jpg",
  hauling: "/images/services_21.jpg",
};

export default function ServicesPage() {
  return (
    <>
      {/* Header */}
      <section className="bg-navy pt-40 pb-20">
        <div className="container-default">
          <span className="label text-bronze-light">What We Do</span>
          <h1 className="mt-4 max-w-2xl font-display text-[clamp(36px,5vw,64px)] font-normal leading-[1.08] text-white">
            Full-Service Landscape Construction
          </h1>
          <p className="mt-6 max-w-lg text-lg leading-relaxed text-white/60">
            From concept to completion, we provide every service needed to
            transform your outdoor space.
          </p>
        </div>
      </section>

      {/* Services List */}
      <section className="bg-cloud py-[clamp(60px,8vw,100px)]">
        <div className="container-default space-y-px">
          {services.map((service, i) => (
            <Reveal key={service.id} delay={(i % 2) * 100}>
              <div
                className={`grid items-center gap-8 bg-white p-8 md:gap-12 md:p-12 lg:grid-cols-[1fr_1.5fr] ${
                  i % 2 === 1 ? "lg:grid-cols-[1.5fr_1fr]" : ""
                }`}
              >
                <div className={i % 2 === 1 ? "lg:order-2" : ""}>
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <Image
                      src={serviceImages[service.id] || "/images/services_14.jpg"}
                      alt={service.name}
                      fill
                      className="object-cover"
                    />
                  </div>
                </div>
                <div className={i % 2 === 1 ? "lg:order-1" : ""}>
                  <h2 className="font-display text-[clamp(24px,2.5vw,36px)] font-medium text-navy">
                    {service.name}
                  </h2>
                  <p className="mt-4 max-w-lg text-base leading-relaxed text-navy/70">
                    {service.description}
                  </p>
                  {"lightingTypes" in service && service.lightingTypes && (
                    <ul className="mt-4 flex flex-wrap gap-2">
                      {(service.lightingTypes as string[]).map((type) => (
                        <li
                          key={type}
                          className="bg-cloud px-3 py-1.5 text-xs font-medium uppercase tracking-wider text-olive"
                        >
                          {type}
                        </li>
                      ))}
                    </ul>
                  )}
                  {"irrigationTypes" in service && service.irrigationTypes && (
                    <ul className="mt-4 flex flex-wrap gap-2">
                      {(service.irrigationTypes as string[]).map((type) => (
                        <li
                          key={type}
                          className="bg-cloud px-3 py-1.5 text-xs font-medium uppercase tracking-wider text-olive"
                        >
                          {type}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="bg-navy py-20 text-center">
        <div className="container-narrow">
          <h2 className="font-display text-[clamp(28px,3.5vw,44px)] text-white">
            Ready to Start Your Project?
          </h2>
          <p className="mx-auto mt-4 max-w-md text-base text-white/60">
            Let&apos;s discuss your vision and create a custom landscape plan.
          </p>
          <Link
            href="/contact"
            className="mt-8 inline-flex bg-bronze px-9 py-4 font-body text-sm font-medium uppercase tracking-wider text-white transition-all duration-400 hover:-translate-y-0.5 hover:bg-bronze-dark"
          >
            Book a Consultation
          </Link>
        </div>
      </section>
    </>
  );
}
