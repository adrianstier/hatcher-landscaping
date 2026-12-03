import Image from "next/image";
import Link from "next/link";
import { company, NAV_LINKS } from "@/lib/data";
export function Footer() {
  return (
    <footer className="bg-navy text-white border-t border-white/20">
      <div className="shell py-14">
        <div className="grid gap-10 md:grid-cols-[1.5fr_1fr_1fr]">
          <div>
            <Link
              href="/"
              className="inline-flex items-center gap-4"
              aria-label="Hatcher Landscape Construction home"
            >
              <Image
                src="/images/homepage_0.png"
                alt=""
                width={65}
                height={52}
                className="brightness-0 invert"
              />
              <span className="font-display text-2xl tracking-wide">
                HATCHER
                <span className="block font-body text-[10px] tracking-[.12em] mt-1">
                  LANDSCAPE CONSTRUCTION
                </span>
              </span>
            </Link>
            <p className="mt-6 text-sm leading-7 text-white/80 max-w-xs">
              Locally and veteran owned.
              <br />
              Santa Barbara, California.
              <br />
              C27 Landscaping · License #{company.license.number}
            </p>
          </div>
          <nav aria-label="Footer navigation">
            <ul className="grid grid-cols-2 gap-x-5">
              {NAV_LINKS.map((l) => (
                <li key={l.href}>
                  <Link
                    className="inline-flex min-h-11 items-center text-sm hover:underline"
                    href={l.href}
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
            <Link
              className="inline-flex min-h-11 items-center text-sm hover:underline"
              href="/water-wise-rebate"
            >
              Water-wise rebate guide
            </Link>
          </nav>
          <div>
            <a
              className="block py-3 text-sm"
              href={`tel:${company.contact.phoneRaw}`}
            >
              {company.contact.phone}
            </a>
            <a
              className="block py-3 text-sm"
              href={`mailto:${company.contact.email}`}
            >
              {company.contact.email}
            </a>
            <a
              className="inline-flex min-h-11 items-center text-sm underline underline-offset-4"
              href={company.social.instagram.url}
              target="_blank"
              rel="noopener noreferrer"
            >
              Follow the work on Instagram ↗
            </a>
            <div className="flex gap-5">
              <a
                className="inline-flex min-h-11 items-center text-xs underline underline-offset-4"
                href={company.social.linkedin.url}
                target="_blank"
                rel="noopener noreferrer"
              >
                LinkedIn
              </a>
              <a
                className="inline-flex min-h-11 items-center text-xs underline underline-offset-4"
                href={company.videos[0].url}
                target="_blank"
                rel="noopener noreferrer"
              >
                YouTube
              </a>
            </div>
          </div>
        </div>
        <div className="mt-12 flex flex-wrap gap-5 justify-between border-t border-white/20 pt-6 text-xs text-white/80">
          <p>© {new Date().getFullYear()} Hatcher Landscape Construction</p>
          <p>
            Santa Barbara · Montecito · Carpinteria · Goleta · Santa Ynez Valley
          </p>
        </div>
      </div>
    </footer>
  );
}
