"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { navLinks, site } from "@/lib/site";

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        scrolled
          ? "border-b border-line bg-paper/80 backdrop-blur-xl"
          : "border-b border-transparent bg-paper/40 backdrop-blur-xl"
      }`}
    >
      <div className="hidden border-b border-line/70 bg-ink md:block">
        <div className="container-page flex h-9 items-center justify-end gap-6 text-[12px] font-medium text-white/70">
          <a
            href={`mailto:${site.email}`}
            className="flex items-center gap-1.5 transition-colors hover:text-white"
          >
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <rect x="3" y="5" width="18" height="14" rx="2" stroke="currentColor" strokeWidth="1.6" />
              <path d="M4 7L12 13L20 7" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            {site.email}
          </a>
          <a
            href={`tel:${site.phone.replace(/\s/g, "")}`}
            className="flex items-center gap-1.5 transition-colors hover:text-white"
          >
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path
                d="M6 3H9L11 8L8.5 9.5C9.5 12 12 14.5 14.5 15.5L16 13L21 15V18C21 19.66 19.66 21 18 21C10.27 20.5 3.5 13.73 3 6C3 4.34 4.34 3 6 3Z"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinejoin="round"
              />
            </svg>
            {site.phone}
          </a>
          <a
            href={`https://wa.me/${site.whatsapp.replace(/[^\d]/g, "")}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 transition-colors hover:text-white"
          >
            <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91C2.13 13.66 2.59 15.36 3.45 16.86L2.05 22L7.3 20.62C8.75 21.41 10.38 21.82 12.04 21.82C17.5 21.82 21.95 17.37 21.95 11.91C21.95 6.45 17.5 2 12.04 2Z" opacity="0.15"/>
              <path d="M17.47 14.38C17.2 14.24 15.85 13.58 15.6 13.49C15.35 13.4 15.17 13.35 14.99 13.62C14.81 13.89 14.3 14.49 14.14 14.67C13.98 14.85 13.82 14.87 13.55 14.73C13.28 14.6 12.4 14.31 11.35 13.38C10.53 12.65 9.98 11.76 9.82 11.49C9.66 11.22 9.8 11.08 9.94 10.94C10.06 10.82 10.21 10.63 10.35 10.47C10.49 10.31 10.53 10.19 10.62 10.01C10.71 9.83 10.67 9.67 10.6 9.53C10.53 9.39 9.98 8.03 9.75 7.48C9.53 6.94 9.3 7.02 9.14 7.01C8.98 7 8.8 7 8.62 7C8.44 7 8.15 7.07 7.9 7.34C7.65 7.61 6.96 8.26 6.96 9.62C6.96 10.98 7.93 12.29 8.07 12.47C8.21 12.65 9.98 15.4 12.7 16.6C13.35 16.88 13.86 17.05 14.26 17.17C14.91 17.38 15.5 17.35 15.97 17.28C16.49 17.2 17.58 16.62 17.81 15.98C18.04 15.34 18.04 14.79 17.97 14.68C17.9 14.57 17.72 14.51 17.47 14.38Z" />
            </svg>
            WhatsApp
          </a>
        </div>
      </div>

      <nav className="container-page flex h-16 items-center justify-between">
        <Link href="/" className="flex items-center gap-2" aria-label={`${site.name} home`}>
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-ink text-paper">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path
                d="M4 12L10 18L20 6"
                stroke="currentColor"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </span>
          <span className="text-[17px] font-semibold tracking-tight text-ink">{site.name}</span>
        </Link>

        <ul className="hidden items-center gap-1 md:flex">
          {navLinks.map((link) => {
            const active = pathname === link.href;
            return (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className={`rounded-full px-4 py-2 text-[14px] font-medium transition-colors ${
                    active ? "text-ink" : "text-muted hover:text-ink"
                  }`}
                >
                  {link.label}
                </Link>
              </li>
            );
          })}
        </ul>

        <div className="hidden md:block">
          <Link href="/contact" className="btn-primary">
            Get a quote
          </Link>
        </div>

        <button
          type="button"
          className="flex h-10 w-10 items-center justify-center rounded-full text-ink md:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            {open ? (
              <path
                d="M6 6L18 18M6 18L18 6"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
            ) : (
              <path
                d="M3 6H21M3 12H21M3 18H21"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
            )}
          </svg>
        </button>
      </nav>

      {open && (
        <div className="border-t border-line bg-paper/95 backdrop-blur-xl md:hidden">
          <ul className="container-page flex flex-col gap-1 py-4">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="block rounded-lg px-3 py-2.5 text-[15px] font-medium text-ink hover:bg-mist"
                >
                  {link.label}
                </Link>
              </li>
            ))}
            <li className="pt-2">
              <Link href="/contact" className="btn-primary w-full">
                Get a quote
              </Link>
            </li>
            <li className="flex flex-col gap-2 border-t border-line pt-4 text-[14px] text-ink/80">
              <a href={`mailto:${site.email}`} className="hover:text-brand-600">
                {site.email}
              </a>
              <a href={`tel:${site.phone.replace(/\s/g, "")}`} className="hover:text-brand-600">
                {site.phone}
              </a>
              <a
                href={`https://wa.me/${site.whatsapp.replace(/[^\d]/g, "")}`}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-brand-600"
              >
                Chat on WhatsApp
              </a>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
