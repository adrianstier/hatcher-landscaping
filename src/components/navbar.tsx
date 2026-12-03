"use client";

import { useState, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { NAV_LINKS } from "@/lib/data";

export function Navbar() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/15 bg-navy text-white">
      <nav
        aria-label="Main navigation"
        className="container-wide relative flex min-h-24 items-center justify-between gap-4"
        onKeyDown={(event) => {
          if (event.key === "Escape" && menuOpen) {
            setMenuOpen(false);
            toggle.current?.focus();
          }
        }}
        onBlur={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget))
            setMenuOpen(false);
        }}
      >
        <Link
          href="/"
          aria-label="Hatcher Landscape Construction home"
          onClick={() => setMenuOpen(false)}
          className="flex items-center gap-3 py-3"
        >
          <Image
            src="/images/homepage_0.png"
            alt=""
            width={50}
            height={40}
            className="h-10 w-auto brightness-0 invert"
          />
          <span className="font-display text-lg tracking-[0.12em]">
            HATCHER
            <span className="block font-body text-[9px] tracking-[0.15em]">
              LANDSCAPE CONSTRUCTION
            </span>
          </span>
        </Link>
        <button
          ref={toggle}
          type="button"
          aria-expanded={menuOpen}
          aria-controls="main-menu"
          onClick={() => setMenuOpen(!menuOpen)}
          className="min-h-11 min-w-16 border border-white/40 px-3 text-sm md:hidden"
        >
          {menuOpen ? "Close" : "Menu"}
        </button>
        <ul
          id="main-menu"
          className={`${menuOpen ? "flex" : "hidden"} absolute inset-x-0 top-full flex-col border-t border-white/15 bg-navy p-6 md:static md:flex md:flex-row md:items-center md:gap-7 md:border-0 md:p-0`}
        >
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                onClick={() => setMenuOpen(false)}
                aria-current={pathname === link.href ? "page" : undefined}
                className={`inline-flex min-h-11 items-center border-b text-sm tracking-wide ${pathname === link.href ? "border-sand text-white" : "border-transparent text-white/80 hover:border-sand hover:text-white"}`}
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
