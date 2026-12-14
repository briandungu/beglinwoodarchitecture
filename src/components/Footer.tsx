"use client";

import { contact, contactLink, nav } from "@/lib/content";
import { useCurrentYear } from "@/lib/useCurrentYear";
import SmartLink from "./ui/SmartLink";

export default function Footer() {
  const year = useCurrentYear();

  return (
    <footer className="overflow-hidden bg-ink px-6 pb-8 pt-10 text-paper md:px-10">
      <div className="mx-auto max-w-[1600px] border-t border-paper/15 pt-12">
        <div className="grid gap-10 md:grid-cols-[1.2fr_1fr_1fr]">
          <div>
            <p className="max-w-xs text-sm leading-relaxed text-paper/55">
              Architects, interior designers and project managers. Designing across Kenya and East
              Africa since 1991.
            </p>
            <SmartLink
              href={contactLink.href}
              className="mt-6 inline-flex items-center gap-3 rounded-full border border-paper/25 px-5 py-2.5 text-sm transition-colors hover:border-clay hover:bg-clay"
            >
              Start a project <span aria-hidden>→</span>
            </SmartLink>
          </div>
          <nav aria-label="Footer">
            <ul className="grid grid-cols-2 gap-2 text-sm">
              {[{ label: "Home", href: "/" }, ...nav, contactLink].map((n) => (
                <li key={n.href}>
                  <SmartLink href={n.href} className="text-paper/70 hover:text-clay">
                    {n.label}
                  </SmartLink>
                </li>
              ))}
            </ul>
          </nav>
          <div className="space-y-2 text-sm md:text-right">
            <a className="block text-paper/70 hover:text-clay" href={`tel:${contact.phones[0].replace(/\s/g, "")}`}>
              {contact.phones[0]}
            </a>
            <a className="block text-paper/70 hover:text-clay" href={`mailto:${contact.email}`}>
              {contact.email}
            </a>
            <div className="flex gap-6 pt-2 md:justify-end">
              <a href={contact.facebook} target="_blank" rel="noopener noreferrer" className="text-paper/70 hover:text-clay">
                Facebook
              </a>
              <a href={contact.twitter} target="_blank" rel="noopener noreferrer" className="text-paper/70 hover:text-clay">
                X / Twitter
              </a>
              <a href="#top" className="text-paper/70 hover:text-clay">
                Top ↑
              </a>
            </div>
          </div>
        </div>

        <p
          aria-hidden
          className="mt-16 select-none whitespace-nowrap pb-[0.12em] font-serif text-[20.5vw] font-light leading-[0.85] tracking-[-0.05em] text-paper/90 xl:text-[min(20.5vw,330px)]"
        >
          Beglin <span className="italic text-clay">Woods</span>
        </p>

        <div className="mt-8 flex flex-col justify-between gap-2 text-xs text-paper/60 sm:flex-row">
          <p>© {year} Beglin Woods Architects Kenya Ltd.</p>
          <p>{contact.street}, Nairobi</p>
        </div>
      </div>
    </footer>
  );
}
