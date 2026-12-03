import Image from "next/image";
import { describeImage } from "@/lib/media";
import Link from "next/link";
import type { ReactNode } from "react";
import type { Project } from "@/lib/projects";

export function ArrowLink({
  href,
  children,
  light = false,
}: {
  href: string;
  children: ReactNode;
  light?: boolean;
}) {
  return (
    <Link
      href={href}
      className={`editorial-link ${light ? "editorial-link-light" : ""}`}
    >
      <span>{children}</span>
      <span aria-hidden="true">↗</span>
    </Link>
  );
}
export function PageLead({
  label,
  title,
  children,
}: {
  label: string;
  title: ReactNode;
  children?: ReactNode;
}) {
  return (
    <section className="page-lead shell">
      <p className="eyebrow">{label}</p>
      <div className="lead-grid">
        <h1>{title}</h1>
        {children && <div className="lead-copy">{children}</div>}
      </div>
    </section>
  );
}
export function ProjectCard({
  project,
  index = 0,
  wide = false,
}: {
  project: Project;
  index?: number;
  wide?: boolean;
}) {
  return (
    <article
      id={project.slug}
      className={`project-card ${wide ? "project-card-wide" : ""}`}
    >
      <Link
        href={`/projects/${project.slug}`}
        className="project-image-link"
        aria-label={`Explore ${project.name}`}
      >
        <div
          className={`project-image ${!project.images.length ? "project-image-archive" : ""}`}
        >
          {project.images[0] ? (
            <Image
              src={project.images[0]}
              alt={describeImage(project.images[0], project.name)}
              fill
              sizes={
                wide
                  ? "(min-width: 900px) 75vw, 92vw"
                  : "(min-width: 900px) 44vw, 92vw"
              }
            />
          ) : (
            <div>
              <span className="eyebrow">Project notes</span>
              <p>{project.headline}</p>
              <span>{project.category}</span>
            </div>
          )}
          <span className="image-open" aria-hidden="true">
            ↗
          </span>
        </div>
      </Link>
      <div className="project-caption">
        <span className="project-number">
          {String(index + 1).padStart(2, "0")}
        </span>
        <div>
          <h2>
            <Link href={`/projects/${project.slug}`}>{project.name}</Link>
          </h2>
          <p>{project.location}</p>
        </div>
        <span className="project-category">{project.category}</span>
      </div>
    </article>
  );
}
export function InquiryBand({
  title = "What would you like to build?",
  project,
}: {
  title?: string;
  project?: string;
}) {
  return (
    <section className="inquiry-band">
      <div className="shell inquiry-inner">
        <p className="eyebrow">Start a conversation</p>
        <h2>{title}</h2>
        <ArrowLink
          href={
            project
              ? `/contact?project=${encodeURIComponent(project)}`
              : "/contact"
          }
          light
        >
          Tell us about your property
        </ArrowLink>
      </div>
    </section>
  );
}
