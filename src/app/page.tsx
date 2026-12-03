import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { company } from "@/lib/data";
import { portfolio } from "@/lib/projects";
import { ArrowLink, InquiryBand, ProjectCard } from "@/components/editorial";

export const metadata: Metadata = { alternates: { canonical: "/" } };

export default function Home() {
  return (
    <>
      <section className="home-opening shell">
        <div className="home-kicker eyebrow">
          <span>Hatcher Landscape Construction</span>
          <span>Santa Barbara, California</span>
        </div>
        <h1 className="home-title">
          Built for life
          <br />
          <em>outside.</em>
        </h1>
      </section>
      <div className="hero-photo">
        <Image
          src={portfolio[0].images[0]}
          alt="Illuminated flagstone pathway and planting at Isabella Lane, Montecito"
          fill
          priority
          sizes="100vw"
        />
        <div className="hero-credit">
          <div>
            <span className="eyebrow">Isabella Lane · Montecito</span>
            <p>Stone paths after dusk.</p>
          </div>
          <ArrowLink href="/projects/isabella-lane" light>
            Explore the project
          </ArrowLink>
        </div>
      </div>
      <section className="intro-section shell">
        <p className="eyebrow">
          Local knowledge.
          <br />
          Hands-on construction.
        </p>
        <div>
          <h2>
            Outdoor spaces for the way
            <br className="hidden md:block" /> you live in Santa Barbara.
          </h2>
          <p className="intro-detail">{company.homepageCopy}</p>
          <ArrowLink href="/about">Meet Ben Hatcher</ArrowLink>
        </div>
      </section>
      <section className="section-space shell">
        <div className="section-top">
          <div>
            <p className="eyebrow">Selected work</p>
            <h2>
              Every property,
              <br />
              its own possibilities.
            </h2>
          </div>
          <ArrowLink href="/projects">View all six projects</ArrowLink>
        </div>
        <div className="project-grid">
          <ProjectCard project={portfolio[1]} index={1} />
          <ProjectCard project={portfolio[4]} index={4} />
        </div>
      </section>
      <section className="craft-section">
        <div className="shell craft-grid">
          <div>
            <p className="eyebrow">What we build</p>
            <h2 className="editorial-heading mt-6">
              From the ground
              <br />
              to the garden.
            </h2>
            <ArrowLink href="/services">Explore our services</ArrowLink>
          </div>
          <div>
            {[
              [
                "01",
                "Stone & structure",
                "Patios, paths, retaining walls and the preparation beneath them.",
                "stone",
              ],
              [
                "02",
                "Planting & water",
                "Planting, irrigation and drainage, considered together.",
                "planting",
              ],
              [
                "03",
                "Light & outdoor living",
                "Pathway lighting, garden lighting and spaces to use after sunset.",
                "lighting",
              ],
            ].map(([n, title, copy, id]) => (
              <Link className="craft-row" href={`/services#${id}`} key={id}>
                <span className="eyebrow">{n}</span>
                <div>
                  <h3>{title}</h3>
                  <p>{copy}</p>
                </div>
                <span aria-hidden="true">↗</span>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <section className="section-space shell founder-grid">
        <div className="founder-photo">
          <Image
            src="/images/about_10.png"
            alt="Ben Hatcher wearing the company's navy work shirt"
            fill
            sizes="(min-width:768px) 40vw, 90vw"
          />
        </div>
        <div className="founder-copy">
          <p className="eyebrow">Ben Hatcher · Founder</p>
          <h2 className="editorial-heading">
            A local business.
            <br />A personal approach.
          </h2>
          <p>
            From a nursery in Spokane to service in the Coast Guard, then UCSB
            and Santa Barbara. Ben’s path led to a company built around working
            with clients on their own properties.
          </p>
          <ArrowLink href="/about">Our story</ArrowLink>
        </div>
      </section>
      <section className="quote-section shell">
        <blockquote>
          “Every day they left the job swept and picked up—another sign of
          professionalism.”<cite>Janet G. · Client testimonial, excerpt</cite>
        </blockquote>
      </section>
      <InquiryBand />
    </>
  );
}
