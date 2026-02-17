import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/reveal";
import { projects } from "@/lib/data";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Browse our portfolio of landscape transformations across Santa Barbara, Montecito, and beyond.",
};

/* Map project names to their best images */
const projectImages: Record<string, string[]> = {
  "Isabella Lane": ["/images/new-projects_100.jpg", "/images/new-projects_22.jpg", "/images/new-projects_102.jpg", "/images/new-projects_101.jpg"],
  "Montros Place": ["/images/new-projects_8.jpg", "/images/new-projects_107.jpg", "/images/new-projects_109.jpg", "/images/new-projects_111.jpg"],
  "Bel Air Knolls": ["/images/new-projects_130.jpg", "/images/new-projects_121.jpg", "/images/new-projects_124.jpg", "/images/new-projects_129.jpg"],
  "Olive Mill Road": ["/images/new-outdoor-lighting_14.jpg", "/images/new-outdoor-lighting_13.jpg", "/images/new-outdoor-lighting_12.jpg", "/images/new-outdoor-lighting_11.jpg"],
  "Dolores Ave.": ["/images/new-projects_20.jpg", "/images/new-projects_131.jpg", "/images/new-projects_132.jpg", "/images/new-projects_134.jpg"],
  "Mesa": ["/images/new-projects_140.jpg", "/images/new-projects_141.jpg", "/images/new-projects_137.jpg", "/images/new-projects_138.jpg"],
};

export default function ProjectsPage() {
  return (
    <>
      {/* Header */}
      <section className="bg-navy pt-40 pb-20">
        <div className="container-default">
          <span className="label text-bronze-light">Our Portfolio</span>
          <h1 className="mt-4 max-w-2xl font-display text-[clamp(36px,5vw,64px)] font-normal leading-[1.08] text-white">
            Recent Transformations
          </h1>
          <p className="mt-6 max-w-lg text-lg leading-relaxed text-white/60">
            Every project tells a story of collaboration, craftsmanship, and a
            shared vision for outdoor living.
          </p>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="bg-cloud py-[clamp(60px,8vw,100px)]">
        <div className="container-default space-y-20">
          {projects.map((project, i) => {
            const images = projectImages[project.name] || ["/images/projects_28.jpg"];
            return (
              <Reveal key={project.name}>
                <article>
                  <div className="mb-6 flex items-end justify-between">
                    <div>
                      <span className="label">{project.location}</span>
                      <h2 className="mt-2 font-display text-[clamp(28px,3vw,42px)] text-navy">
                        {project.name}
                      </h2>
                    </div>
                    <span className="hidden bg-navy/8 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-navy/50 sm:block">
                      {project.label}
                    </span>
                  </div>

                  {/* Image Grid */}
                  <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                    {images.map((src, j) => (
                      <div
                        key={src}
                        className={`group relative overflow-hidden ${
                          j === 0 ? "sm:col-span-2 sm:row-span-2" : ""
                        }`}
                      >
                        <div className={`relative ${j === 0 ? "aspect-square" : "aspect-[4/3]"}`}>
                          <Image
                            src={src}
                            alt={`${project.name} — image ${j + 1}`}
                            fill
                            className="object-cover transition-transform duration-700 group-hover:scale-105"
                          />
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Work Items */}
                  {project.workItems.length > 0 && (
                    <div className="mt-6 rounded bg-white p-6">
                      <h3 className="mb-3 text-xs font-semibold uppercase tracking-wider text-olive">
                        Scope of Work
                      </h3>
                      <ul className="space-y-1.5">
                        {project.workItems.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2 text-sm text-navy/70"
                          >
                            <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-bronze" />
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </article>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* Videos Section */}
      <section className="bg-white py-[clamp(60px,8vw,100px)]">
        <div className="container-default">
          <Reveal className="mb-12 text-center">
            <span className="label">Before & After</span>
            <h2 className="mt-4 font-display text-[clamp(28px,3.5vw,44px)] text-navy">
              Watch the Transformation
            </h2>
          </Reveal>
          <div className="grid gap-8 md:grid-cols-2">
            <Reveal>
              <div className="aspect-video overflow-hidden bg-navy">
                <iframe
                  src="https://www.youtube.com/embed/ZOdyt7qwVT4"
                  title="Hatcher Landscape Construction BEFORE &amp; AFTER in Goleta, CA"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="h-full w-full"
                />
              </div>
              <p className="mt-3 text-sm text-navy/60">
                Before &amp; After — Goleta, CA
              </p>
            </Reveal>
            <Reveal delay={100}>
              <div className="aspect-video overflow-hidden bg-navy">
                <iframe
                  src="https://www.youtube.com/embed/SD3q2DrMdTU"
                  title="Before and After Landscape: Atascadero St., Santa Barbara, CA"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="h-full w-full"
                />
              </div>
              <p className="mt-3 text-sm text-navy/60">
                Before &amp; After — Atascadero St., Santa Barbara
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-navy py-20 text-center">
        <div className="container-narrow">
          <h2 className="font-display text-[clamp(28px,3.5vw,44px)] text-white">
            Your Project Could Be Next
          </h2>
          <Link
            href="/contact"
            className="mt-8 inline-flex bg-bronze px-9 py-4 font-body text-sm font-medium uppercase tracking-wider text-white transition-all duration-400 hover:-translate-y-0.5 hover:bg-bronze-dark"
          >
            Start Your Transformation
          </Link>
        </div>
      </section>
    </>
  );
}
