import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/reveal";
import { TestimonialCarousel } from "@/components/testimonial-carousel";
import { company, services, projects } from "@/lib/data";

/* ========================================
   SERVICE ICONS — inline SVGs
   ======================================== */
const serviceIcons: Record<string, React.ReactNode> = {
  hardscape: (
    <svg viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="1.5" className="h-10 w-10 text-olive">
      <rect x="4" y="20" width="14" height="16" rx="1" />
      <rect x="22" y="12" width="14" height="24" rx="1" />
      <path d="M8 16 L8 8 L18 8 L18 20" />
    </svg>
  ),
  irrigation: (
    <svg viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="1.5" className="h-10 w-10 text-olive">
      <path d="M20 4 C20 4 8 14 8 24 C8 31 13.4 36 20 36 C26.6 36 32 31 32 24 C32 14 20 4 20 4Z" />
      <path d="M20 20 L20 32" />
      <path d="M16 26 L20 22 L24 26" />
    </svg>
  ),
  "outdoor-lighting": (
    <svg viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="1.5" className="h-10 w-10 text-olive">
      <circle cx="20" cy="14" r="6" />
      <path d="M12 14 L4 14" /><path d="M28 14 L36 14" />
      <path d="M14 8 L8 2" /><path d="M26 8 L32 2" /><path d="M20 8 L20 2" />
      <path d="M18 36 L18 22 C18 20.9 18.9 20 20 20 C21.1 20 22 20.9 22 22 L22 36" />
    </svg>
  ),
  planting: (
    <svg viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="1.5" className="h-10 w-10 text-olive">
      <path d="M6 36 C6 36 10 28 14 24 C18 20 22 16 20 10 C18 4 24 2 26 6 C28 10 24 14 28 18 C32 22 36 28 36 36" />
      <path d="M20 24 L20 36" /><path d="M14 30 L20 24 L26 30" />
    </svg>
  ),
  "artificial-grass-installation": (
    <svg viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="1.5" className="h-10 w-10 text-olive">
      <rect x="4" y="24" width="32" height="12" rx="1" />
      <path d="M4 28 L36 28" />
      <path d="M10 24 L10 12 C10 10 12 8 14 8 L26 8 C28 8 30 10 30 12 L30 24" />
      <circle cx="20" cy="16" r="3" />
    </svg>
  ),
  demolition: (
    <svg viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="1.5" className="h-10 w-10 text-olive">
      <path d="M4 36 L14 26 L20 32 L36 10" />
      <path d="M28 10 L36 10 L36 18" />
      <path d="M4 28 L4 36 L12 36" />
    </svg>
  ),
};

/* Map services to our 6 consolidated cards */
const displayServices = [
  { ...services.find((s) => s.id === "hardscape")!, icon: "hardscape" },
  { ...services.find((s) => s.id === "irrigation")!, name: "Water & Irrigation", icon: "irrigation" },
  { ...services.find((s) => s.id === "outdoor-lighting")!, icon: "outdoor-lighting" },
  { ...services.find((s) => s.id === "planting")!, name: "Softscape & Planting", icon: "planting" },
  { ...services.find((s) => s.id === "artificial-grass-installation")!, name: "Artificial Turf", icon: "artificial-grass-installation" },
  { ...services.find((s) => s.id === "demolition")!, name: "Site Preparation", icon: "demolition" },
];

/* Project images for gallery */
const galleryImages = [
  { src: "/images/outdoor-lighting_0.jpg", label: "Estate Lighting", name: "Olive Mill Road", location: "Montecito", tall: true },
  { src: "/images/new-projects_124.jpg", label: "Fire Pit & Lounge", name: "Oak Hollow Retreat", location: "Santa Barbara" },
  { src: "/images/new-projects_8.jpg", label: "Hardscape & Turf", name: "Montros Place", location: "Santa Barbara" },
  { src: "/images/new-projects_20.jpg", label: "Stone & Patio", name: "Hillside Terraces", location: "Goleta" },
  { src: "/images/new-outdoor-lighting_13.jpg", label: "Pathway Lighting", name: "Garden at Dusk", location: "Montecito" },
];

export default function Home() {
  return (
    <>
      {/* ==================== HERO ==================== */}
      <section className="relative flex min-h-[700px] h-screen items-end overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/projects_35.jpg"
            alt="Twilight garden pathway with warm landscape lighting in Santa Barbara"
            fill
            className="object-cover object-[center_40%]"
            priority
          />
        </div>
        <div className="absolute inset-0 z-[1] bg-gradient-to-b from-navy/25 via-navy/10 via-40% to-navy/75" />

        <div className="container-wide relative z-[2] pb-[clamp(60px,8vh,100px)]">
          <p className="mb-5 animate-[fadeUp_1s_cubic-bezier(0.16,1,0.3,1)_0.3s_both] font-body text-[11px] font-semibold uppercase tracking-[0.25em] text-bronze-light">
            Veteran Owned &bull; Santa Barbara &bull; Est. 2021
          </p>
          <h1 className="mb-6 max-w-[800px] animate-[fadeUp_1s_cubic-bezier(0.16,1,0.3,1)_0.5s_both] font-display text-[clamp(42px,6vw,80px)] font-normal leading-[1.08] text-white">
            Architectural Landscapes<br />
            for the <em className="text-bronze-light">Santa Barbara</em> Lifestyle
          </h1>
          <p className="mb-10 max-w-[520px] animate-[fadeUp_1s_cubic-bezier(0.16,1,0.3,1)_0.7s_both] font-body text-[clamp(15px,1.4vw,18px)] font-light leading-relaxed text-white/80">
            Over 20 years of experience creating sustainable, water-wise outdoor living spaces across Montecito, Carpinteria, Goleta, and the Santa Ynez Valley.
          </p>
          <div className="flex items-center gap-6 animate-[fadeUp_1s_cubic-bezier(0.16,1,0.3,1)_0.9s_both]">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2.5 bg-bronze px-9 py-4 font-body text-sm font-medium uppercase tracking-wider text-white transition-all duration-400 hover:-translate-y-0.5 hover:bg-bronze-dark"
            >
              Start Your Project
            </Link>
            <Link
              href="/projects"
              className="border-b border-white/30 pb-0.5 font-body text-[13px] font-medium uppercase tracking-wider text-white/70 transition-all duration-400 hover:border-white hover:text-white"
            >
              View Our Work
            </Link>
          </div>
        </div>
      </section>

      {/* ==================== INTRO / TRUST ==================== */}
      <section className="bg-white py-[clamp(80px,10vw,140px)]">
        <div className="container-default grid items-center gap-[clamp(40px,6vw,100px)] lg:grid-cols-2">
          <Reveal>
            <div>
              <span className="label">Our Craft</span>
              <h2 className="mt-4 font-display text-[clamp(32px,3.5vw,52px)] leading-[1.12] text-navy">
                Transforming outdoor spaces into{" "}
                <em className="text-olive">living&nbsp;architecture</em>
              </h2>
              <p className="mt-7 max-w-[480px] text-base leading-relaxed text-navy/70">
                {company.homepageCopy}
              </p>

              <div className="mt-9 flex gap-10 border-t border-navy/12 pt-9">
                <Reveal delay={100} className="flex flex-col">
                  <span className="font-display text-[42px] font-normal leading-none text-navy">20+</span>
                  <span className="mt-1 text-xs font-medium uppercase tracking-wider text-olive">Years Experience</span>
                </Reveal>
                <Reveal delay={200} className="flex flex-col">
                  <span className="font-display text-[42px] font-normal leading-none text-navy">A+</span>
                  <span className="mt-1 text-xs font-medium uppercase tracking-wider text-olive">BBB Rating</span>
                </Reveal>
                <Reveal delay={300} className="flex flex-col">
                  <span className="font-display text-[42px] font-normal leading-none text-navy">5.0</span>
                  <span className="mt-1 text-xs font-medium uppercase tracking-wider text-olive">BuildZoom Stars</span>
                </Reveal>
              </div>
            </div>
          </Reveal>

          <Reveal scale delay={200}>
            <div className="relative">
              <Image
                src="/images/services_14.jpg"
                alt="Lush green landscape with manicured lawn"
                width={600}
                height={750}
                className="w-full object-cover"
                style={{ aspectRatio: "4/5" }}
              />
              <div className="absolute -bottom-8 -left-8 w-[200px] bg-navy p-7">
                <span className="label text-bronze-light">License</span>
                <p className="mt-2 font-display text-lg font-normal leading-snug text-white">
                  #{company.license.number}<br />C27 Landscaping
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ==================== SERVICES ==================== */}
      <section className="bg-cloud py-[clamp(80px,10vw,140px)]">
        <div className="container-default">
          <Reveal className="mb-[clamp(50px,6vw,80px)] text-center">
            <span className="label">What We Do</span>
            <h2 className="mt-4 font-display text-[clamp(32px,3.5vw,52px)] text-navy">
              Full-Service Landscape Construction
            </h2>
          </Reveal>

          <div className="grid gap-0.5 sm:grid-cols-2 lg:grid-cols-3">
            {displayServices.map((service, i) => (
              <Reveal key={service.id} delay={(i % 3) * 100}>
                <Link
                  href="/services"
                  className="group relative block overflow-hidden bg-white p-[clamp(32px,3vw,48px)] transition-colors duration-400 hover:bg-cloud-warm"
                >
                  <div className="absolute top-0 left-0 h-[3px] w-full origin-left scale-x-0 bg-bronze transition-transform duration-400 group-hover:scale-x-100" />
                  {serviceIcons[service.icon]}
                  <h3 className="mt-5 font-display text-[22px] font-medium text-navy">
                    {service.name}
                  </h3>
                  <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-navy/70">
                    {service.description}
                  </p>
                  <span className="mt-5 inline-flex items-center gap-2 text-[13px] font-medium uppercase tracking-wider text-bronze opacity-0 transition-all duration-400 -translate-x-2.5 group-hover:translate-x-0 group-hover:opacity-100">
                    Learn more &rarr;
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== PROJECTS ==================== */}
      <section className="bg-white py-[clamp(80px,10vw,140px)]">
        <div className="container-wide">
          <Reveal className="container-default mb-[clamp(50px,6vw,80px)] flex items-end justify-between">
            <div>
              <span className="label">Featured Work</span>
              <h2 className="mt-4 font-display text-[clamp(32px,3.5vw,52px)] text-navy">
                Recent Transformations
              </h2>
            </div>
            <Link
              href="/projects"
              className="whitespace-nowrap border-b border-bronze pb-0.5 text-[13px] font-medium uppercase tracking-wider text-bronze transition-colors hover:text-bronze-dark"
            >
              View All Projects
            </Link>
          </Reveal>

          <div className="grid h-[clamp(500px,60vh,700px)] gap-4 grid-cols-[1.2fr_0.8fr_1fr] grid-rows-2 max-lg:h-auto max-lg:grid-cols-2 max-lg:grid-rows-none max-md:grid-cols-1">
            {galleryImages.map((img, i) => (
              <Reveal
                key={img.name}
                scale
                delay={i * 100}
                className={`group relative overflow-hidden cursor-pointer ${
                  i === 0
                    ? "row-span-2 max-lg:row-span-1 max-lg:col-span-2 max-md:col-span-1"
                    : ""
                } ${i > 0 ? "max-lg:aspect-[4/3]" : ""} max-md:aspect-[4/3]`}
              >
                <Image
                  src={img.src}
                  alt={img.name}
                  fill
                  className="object-cover transition-transform duration-1000 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-navy/80 via-transparent p-7 opacity-0 transition-opacity duration-400 group-hover:opacity-100 max-md:opacity-100">
                  <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-bronze-light">
                    {img.label}
                  </span>
                  <h3 className="mt-1.5 font-display text-2xl font-medium text-white">
                    {img.name}
                  </h3>
                  <span className="text-[13px] text-white/70">{img.location}</span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== TESTIMONIALS ==================== */}
      <section className="relative overflow-hidden bg-navy py-[clamp(80px,10vw,140px)]">
        <div className="absolute -top-[100px] -right-[100px] h-[500px] w-[500px] rounded-full bg-[radial-gradient(circle,rgba(168,137,108,0.08)_0%,transparent_70%)] pointer-events-none" />
        <div className="container-narrow">
          <Reveal className="mb-[clamp(50px,6vw,70px)] text-center">
            <span className="label text-bronze-light">Client Experiences</span>
            <h2 className="mt-4 font-display text-[clamp(32px,3.5vw,48px)] text-white">
              Words from Our Clients
            </h2>
          </Reveal>
          <Reveal delay={200}>
            <TestimonialCarousel />
          </Reveal>
        </div>
      </section>

      {/* ==================== ABOUT BEN ==================== */}
      <section className="bg-cloud py-[clamp(80px,10vw,140px)]">
        <div className="container-default grid items-center gap-[clamp(40px,6vw,100px)] lg:grid-cols-[1fr_1.2fr]">
          <Reveal scale>
            <div className="relative">
              <Image
                src="/images/about_10.png"
                alt="Ben Hatcher — Owner of Hatcher Landscape Construction"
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
              <h2 className="mt-4 mb-6 font-display text-[clamp(32px,3.5vw,48px)] text-navy">
                Ben Hatcher
              </h2>
              <p className="mb-5 max-w-[520px] text-base leading-relaxed text-navy/70">
                Ben grew up in Spokane, Washington where his love of the outdoors
                began. At a very early age, he worked at a local nursery and
                eventually started his own business in high school installing ponds
                for friends and family.
              </p>
              <p className="max-w-[520px] text-base leading-relaxed text-navy/70">
                After serving in the Coast Guard — where he circumnavigated the
                world and visited over 30 countries — Ben moved to Santa Barbara
                and graduated from UCSB. He founded Hatcher Landscape Construction
                to create spaces where clients could enjoy making memories for
                years to come.
              </p>

              <div className="mt-9 flex gap-10">
                <Reveal delay={100} className="flex flex-col gap-1">
                  <span className="font-display text-lg font-medium text-navy">UCSB</span>
                  <span className="text-xs font-medium uppercase tracking-wider text-olive">Graduate</span>
                </Reveal>
                <Reveal delay={200} className="flex flex-col gap-1">
                  <span className="font-display text-lg font-medium text-navy">Top 27%</span>
                  <span className="text-xs font-medium uppercase tracking-wider text-olive">CA Contractors</span>
                </Reveal>
                <Reveal delay={300} className="flex flex-col gap-1">
                  <span className="font-display text-lg font-medium text-navy">C27</span>
                  <span className="text-xs font-medium uppercase tracking-wider text-olive">Licensed</span>
                </Reveal>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ==================== CTA BANNER ==================== */}
      <section className="relative overflow-hidden py-[clamp(80px,10vw,120px)]">
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/new-outdoor-lighting_4.jpg"
            alt="String lights over outdoor dining under ancient oak tree"
            fill
            className="object-cover"
          />
        </div>
        <div className="absolute inset-0 z-[1] bg-navy/82" />
        <Reveal className="container-narrow relative z-[2] text-center">
          <span className="label text-bronze-light">Start Something Beautiful</span>
          <h2 className="mt-4 font-display text-[clamp(32px,4vw,56px)] text-white">
            Let&apos;s Create Your <em className="text-bronze-light">Outdoor&nbsp;Vision</em>
          </h2>
          <p className="mx-auto mt-5 mb-10 max-w-[560px] text-[17px] leading-relaxed text-white/70">
            Whether you&apos;re envisioning a complete estate renovation or a
            thoughtful garden refresh, we&apos;d love to hear about your project.
          </p>
          <div className="flex flex-col items-center justify-center gap-5 sm:flex-row">
            <a
              href={`tel:${company.contact.phoneRaw}`}
              className="inline-flex items-center gap-2 bg-bronze px-9 py-4 font-body text-sm font-medium uppercase tracking-wider text-white transition-all duration-400 hover:-translate-y-0.5 hover:bg-bronze-dark"
            >
              Call {company.contact.phone}
            </a>
            <a
              href={`mailto:${company.contact.email}`}
              className="inline-flex items-center gap-2 border border-white/30 bg-transparent px-9 py-4 font-body text-sm font-medium uppercase tracking-wider text-white transition-all duration-400 hover:border-white/70 hover:bg-white/5"
            >
              Email Us
            </a>
          </div>
        </Reveal>
      </section>
    </>
  );
}
