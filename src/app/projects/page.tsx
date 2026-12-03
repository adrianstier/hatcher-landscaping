import { ProjectVideo } from "@/components/project-video";
import type { Metadata } from "next";
import { portfolio } from "@/lib/projects";
import { company } from "@/lib/data";
import { PageLead, ProjectCard, InquiryBand } from "@/components/editorial";
export const metadata: Metadata = {
  title: "Projects",
  description:
    "Explore Hatcher landscape construction projects in Santa Barbara and Montecito, from stone paths to planted hillsides.",
  alternates: { canonical: "/projects" },
};
export default function ProjectsPage() {
  return (
    <>
      <PageLead
        label="Our work · Santa Barbara & Montecito"
        title={
          <>
            Places made
            <br />
            for living.
          </>
        }
      >
        <p>
          Stone paths, kitchen gardens, hillside planting and evenings outdoors.
          Explore the work, property by property.
        </p>
      </PageLead>
      <section className="shell pb-24" aria-label="Project portfolio">
        <div className="project-grid">
          {portfolio.map((project, i) => (
            <ProjectCard key={project.slug} project={project} index={i} />
          ))}
        </div>
      </section>
      <section className="craft-section">
        <div className="shell">
          <div className="section-top">
            <div>
              <p className="eyebrow">In motion</p>
              <h2>Before & after.</h2>
            </div>
            <p className="max-w-sm leading-8">
              Two views of the work, from the original site to the completed
              landscape.
            </p>
          </div>
          <div className="grid gap-8 md:grid-cols-2">
            {company.videos.map((video) => (
              <figure key={video.videoId}>
                <ProjectVideo videoId={video.videoId} title={video.title} />
                <figcaption className="mt-4 text-sm leading-6">
                  {video.title}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>
      <InquiryBand />
    </>
  );
}
