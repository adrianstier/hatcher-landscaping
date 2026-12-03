import type { Metadata } from "next";
import Image from "next/image";
import { describeImage } from "@/lib/media";
import { ProjectGallery } from "@/components/project-gallery";
import { notFound } from "next/navigation";
import { portfolio, getProject } from "@/lib/projects";
import { ArrowLink, InquiryBand, PageLead } from "@/components/editorial";
export const dynamicParams = false;
export function generateStaticParams() {
  return portfolio.map((p) => ({ slug: p.slug }));
}
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) return {};
  return {
    title: `${p.name}, ${p.location}`,
    description: p.summary,
    alternates: { canonical: `/projects/${slug}` },
    openGraph: {
      title: `${p.name} | Hatcher Landscape Construction`,
      description: p.summary,
      images: p.images[0] ? [{ url: p.images[0], alt: p.headline }] : [],
    },
  };
}
export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) notFound();
  const next =
    portfolio[
      (portfolio.findIndex((x) => x.slug === slug) + 1) % portfolio.length
    ];
  return (
    <>
      <PageLead label={`${p.location} · Project study`} title={p.name}>
        <p>{p.summary}</p>
        <ArrowLink href="/projects">All projects</ArrowLink>
      </PageLead>
      <ProjectGallery
        images={p.images}
        name={p.name}
        alt={`${p.name}: ${p.headline.toLowerCase()}`}
      />
      <section className="story-grid shell">
        <dl className="project-facts">
          <div>
            <dt>Location</dt>
            <dd>{p.location}</dd>
          </div>
          <div>
            <dt>Work</dt>
            <dd>{p.category}</dd>
          </div>
          <div>
            <dt>Landscape construction</dt>
            <dd>Hatcher Landscape Construction</dd>
          </div>
        </dl>
        <div>
          <h2>{p.headline}</h2>
          <ul className="scope-list">
            {p.workItems.map((item, i) => (
              <li key={`${i}-${item}`}>{item}</li>
            ))}
          </ul>
        </div>
      </section>
      {p.images[1] && (
        <figure className="shell pb-20">
          <div className="project-hero">
            <Image
              src={p.images[1]}
              alt={describeImage(p.images[1], p.name)}
              fill
              sizes="90vw"
            />
          </div>
          <figcaption className="mt-4 text-sm">
            {p.name} · {p.location}
          </figcaption>
        </figure>
      )}
      <div className="shell pb-20">
        <ArrowLink href={`/projects/${next.slug}`}>
          Next project: {next.name}
        </ArrowLink>
      </div>
      <InquiryBand title="Something here you have in mind?" project={p.name} />
    </>
  );
}
