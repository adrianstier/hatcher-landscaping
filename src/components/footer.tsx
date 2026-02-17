import Link from "next/link";
import { NAV_LINKS, SERVICE_AREAS, company } from "@/lib/data";

export function Footer() {
  return (
    <footer className="bg-navy pt-16 pb-10 md:pt-20">
      <div className="container-default">
        {/* Top Grid */}
        <div className="grid grid-cols-1 gap-10 border-b border-white/8 pb-12 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div>
            <h3 className="font-display text-[22px] font-medium text-white mb-4">
              Hatcher Landscape Construction
            </h3>
            <p className="max-w-[300px] text-sm leading-relaxed text-white/50">
              Creating sustainable, water-wise outdoor living spaces across
              Santa Barbara County. Veteran owned. Locally operated.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="label mb-5 text-bronze-light">Navigation</h4>
            <ul className="space-y-2.5">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/50 transition-colors hover:text-white/90"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/water-wise-rebate"
                  className="text-sm text-white/50 transition-colors hover:text-white/90"
                >
                  Water-Wise Rebate
                </Link>
              </li>
            </ul>
          </div>

          {/* Service Areas */}
          <div>
            <h4 className="label mb-5 text-bronze-light">Service Areas</h4>
            <ul className="space-y-2.5">
              {SERVICE_AREAS.map((area) => (
                <li key={area}>
                  <span className="text-sm text-white/50">{area}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="label mb-5 text-bronze-light">Contact</h4>
            <ul className="space-y-2.5">
              <li>
                <a
                  href={`tel:${company.contact.phoneRaw}`}
                  className="text-sm text-white/50 transition-colors hover:text-white/90"
                >
                  {company.contact.phone}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${company.contact.email}`}
                  className="text-sm text-white/50 transition-colors hover:text-white/90"
                >
                  {company.contact.email}
                </a>
              </li>
              <li>
                <span className="text-sm text-white/50">
                  License #{company.license.number}
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="flex flex-col items-center justify-between gap-4 pt-8 sm:flex-row">
          <p className="text-[13px] text-white/30">
            &copy; {new Date().getFullYear()} Hatcher Landscape Construction.
            All rights reserved.
          </p>
          <div className="flex gap-5">
            <a
              href={company.social.instagram.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[13px] text-white/40 transition-colors hover:text-bronze-light"
            >
              Instagram
            </a>
            <a
              href={company.social.linkedin.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[13px] text-white/40 transition-colors hover:text-bronze-light"
            >
              LinkedIn
            </a>
            <a
              href={`https://www.youtube.com/watch?v=${company.videos[0].videoId}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[13px] text-white/40 transition-colors hover:text-bronze-light"
            >
              YouTube
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
