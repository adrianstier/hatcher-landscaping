import { Suspense } from "react";
import type { Metadata } from "next";
import { ContactForm } from "@/components/contact-form";
import { company } from "@/lib/data";
import { PageLead } from "@/components/editorial";
export const metadata: Metadata = {
  title: "Start a Conversation",
  description:
    "Talk with Ben Hatcher about landscape construction in Santa Barbara, Montecito, Goleta, Carpinteria or the Santa Ynez Valley.",
  alternates: { canonical: "/contact" },
};
export default function ContactPage() {
  return (
    <>
      <PageLead
        label="Contact Hatcher"
        title={
          <>
            Tell us about
            <br />
            your place.
          </>
        }
      >
        <p>
          A garden to rethink, a hillside to work with, or a space for evenings
          outside. Start with what you have in mind.
        </p>
      </PageLead>
      <section className="shell contact-grid">
        <aside className="contact-aside">
          <h2>A conversation with Ben.</h2>
          <p>
            Share where your property is, the work you’re considering and any
            timing you have in mind.
          </p>
          <div className="mt-6">
            <a href={`tel:${company.contact.phoneRaw}`}>
              {company.contact.phone}
            </a>
            <br />
            <a href={`mailto:${company.contact.email}`}>
              {company.contact.email}
            </a>
          </div>
          <div className="mt-10">
            <p className="eyebrow">Where we work</p>
            <p className="mt-3">
              Santa Barbara · Montecito · Carpinteria · Goleta · Santa Ynez
              Valley
            </p>
          </div>
          <div className="mt-10">
            <p className="eyebrow">Company details</p>
            <p className="mt-3">
              License #{company.license.number}
              <br />
              {company.contact.address.full}
            </p>
          </div>
        </aside>
        <div className="inquiry-form-panel">
          <h2>Your project</h2>
          <Suspense
            fallback={
              <p className="mt-5 leading-8">
                For project inquiries, use the phone or email link on this page.
              </p>
            }
          >
            <ContactForm />
          </Suspense>
        </div>
      </section>
    </>
  );
}
