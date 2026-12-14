import Link from "next/link";

export default function NotFound() {
  return (
    <main data-hero className="flex min-h-[90svh] flex-col justify-center bg-ink px-6 pt-24 text-paper md:px-10">
      <div className="mx-auto w-full max-w-[1600px]">
        <p className="text-xs uppercase tracking-[0.3em] text-paper/60">Error 404</p>
        <h1 className="mt-5 max-w-4xl font-serif text-6xl font-light leading-[0.95] tracking-tight md:text-8xl">
          This page has <span className="italic text-clay">moved or never existed.</span>
        </h1>
        <p className="mt-8 max-w-xl text-lg text-paper/70">
          If you followed an old link, the page has probably been reorganised. One of these
          should help:
        </p>
        <ul className="mt-10 flex flex-wrap gap-3">
          {[
            ["Home", "/"],
            ["Projects", "/projects"],
            ["About", "/about"],
            ["News", "/news"],
            ["Contact", "/contact"],
          ].map(([label, href]) => (
            <li key={href}>
              <Link
                href={href}
                className="inline-block rounded-full border border-paper/25 px-5 py-2.5 text-sm transition-colors hover:border-clay hover:bg-clay"
              >
                {label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
}
