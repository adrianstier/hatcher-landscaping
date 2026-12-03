import type { Metadata } from "next";
import Image from "next/image";
import { services } from "@/lib/data";
import { PageLead, ArrowLink, InquiryBand } from "@/components/editorial";
export const metadata: Metadata = {
  title: "Landscape Construction Services",
  description:
    "Stonework, planting, irrigation, drainage, outdoor lighting and site preparation for Santa Barbara properties.",
  alternates: { canonical: "/services" },
};
const chapters = [
  {
    id: "stone",
    title: "Stone & structure",
    image: "/images/dolores-ave-completed-1.jpg",
    alt: "Stone retaining walls and planting at Hatcher’s Dolores Ave. project",
    caption: "Dolores Ave. · Hatcher project",
    project: "dolores-ave",
    projectName: "Dolores Ave.",
    services: [
      "hardscape",
      "garden-paths-and-walkways",
      "demolition",
      "excavation",
      "hauling",
    ],
  },
  {
    id: "planting",
    title: "Planting & water",
    image: "/images/stock/agave-garden.webp",
    alt: "Blue-green agaves and red succulents in a planted front garden",
    caption: "Garden inspiration · Simone / Adobe Stock",
    project: "montros-place",
    projectName: "Montros Place",
    services: ["softscape", "planting", "irrigation", "drainage", "mulch"],
  },
  {
    id: "lighting",
    title: "Light & outdoor living",
    image: "/images/stock/outdoor-living.webp",
    alt: "Outdoor seating beside a dark timber house with warm lights at dusk",
    caption: "Outdoor living inspiration · Wirestock / Adobe Stock",
    project: "isabella-lane",
    projectName: "Isabella Lane",
    services: ["outdoor-lighting", "artificial-grass-installation"],
  },
];
export default function ServicesPage() {
  return (
    <>
      <PageLead
        label="Landscape construction"
        title={
          <>
            The work behind
            <br />
            the garden.
          </>
        }
      >
        <p>
          From clearing and grading to the last light along a pathway. Explore
          our services, with garden inspiration and links to our own projects.
        </p>
      </PageLead>
      <div className="shell">
        {chapters.map((chapter, i) => (
          <section id={chapter.id} className="service-chapter" key={chapter.id}>
            <figure className="service-figure">
              <div className="service-visual">
                <Image
                  src={chapter.image}
                  alt={chapter.alt}
                  fill
                  sizes="(min-width:768px) 42vw,90vw"
                />
              </div>
              <figcaption className="mt-4 text-sm">
                {chapter.caption}
              </figcaption>
            </figure>
            <div>
              <span className="eyebrow">
                {String(i + 1).padStart(2, "0")} / Construction disciplines
              </span>
              <h2>{chapter.title}</h2>
              {chapter.services.map((id) => {
                const s = services.find((s) => s.id === id)!;
                return (
                  <details key={id} className="service-details">
                    <summary>{s.name}</summary>
                    <p>{s.description}</p>
                  </details>
                );
              })}
              <ArrowLink href={`/projects/${chapter.project}`}>
                Explore {chapter.projectName}
              </ArrowLink>
            </div>
          </section>
        ))}
      </div>
      <InquiryBand title="Tell us what your property needs." />
    </>
  );
}
