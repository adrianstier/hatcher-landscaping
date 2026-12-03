import { PageLead, ArrowLink } from "@/components/editorial";
export default function NotFound() {
  return (
    <>
      <PageLead
        label="404 · Page not found"
        title={
          <>
            Let’s find
            <br />
            your way back.
          </>
        }
      >
        <p>
          This page may have moved. Explore our work or get in touch about your
          property.
        </p>
      </PageLead>
      <div className="shell flex flex-wrap gap-10 pb-28">
        <ArrowLink href="/projects">Explore projects</ArrowLink>
        <ArrowLink href="/contact">Contact Hatcher</ArrowLink>
      </div>
    </>
  );
}
