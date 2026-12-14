import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import PageHero from "@/components/PageHero";
import Gallery from "@/components/Gallery";
import { coverOf, getProject, neighbours, projects, relatedProjects, sectorSlug } from "@/lib/projects";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) return {};
  const where = p.location ? ` in ${p.location}` : "";
  return {
    title: p.name,
    description: `${p.name}: a ${p.sector.toLowerCase()} project${where} by Beglin Woods Architects, Nairobi.`,
    alternates: { canonical: `/projects/${p.slug}` },
    openGraph: { images: [coverOf(p).src] },
  };
}

export default async function ProjectPage({ params }: PageProps<"/projects/[slug]">) {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) notFound();

  const { prev, next } = neighbours(p.slug);
  const related = relatedProjects(p);
  const facts = [
    ["Sector", p.sector],
    ["Location", p.location ?? "East Africa"],
    ["Architect", "Beglin Woods Architects"],
    ["Photographs", String(p.images.length)],
  ];

  return (
    <main>
      <PageHero
        eyebrow={p.sector}
        title={p.name}
        image={coverOf(p).src}
        imageAlt={`${p.name}, main view`}
      >
        <dl className="mt-12 grid max-w-4xl grid-cols-2 gap-6 border-t border-paper/20 pt-6 text-sm md:grid-cols-4">
          {facts.map(([k, v]) => (
            <div key={k}>
              <dt className="text-xs uppercase tracking-[0.25em] text-paper/60">{k}</dt>
              <dd className="mt-2 text-paper/90">{v}</dd>
            </div>
          ))}
        </dl>
      </PageHero>

      <section className="px-6 py-16 md:px-10 md:py-24">
        <div className="mx-auto max-w-[1600px]">
          <nav aria-label="Breadcrumb" className="mb-10 text-sm text-stone">
            <ol className="flex flex-wrap items-center gap-2">
              <li>
                <Link href="/projects" className="hover:text-clay">
                  Projects
                </Link>
              </li>
              <li aria-hidden>/</li>
              <li>
                <Link href={`/projects?sector=${sectorSlug(p.sector)}`} className="hover:text-clay">
                  {p.sector}
                </Link>
              </li>
              <li aria-hidden>/</li>
              <li aria-current="page" className="text-ink">
                {p.name}
              </li>
            </ol>
          </nav>
          <Gallery photos={p.images} name={p.name} />
        </div>
      </section>

      {related.length > 0 && (
        <section className="border-t border-ink/15 px-6 py-20 md:px-10 md:py-28">
          <div className="mx-auto max-w-[1600px]">
            <div className="flex items-end justify-between gap-6">
              <h2 className="font-serif text-4xl font-light tracking-tight md:text-5xl">
                More in <span className="italic text-clay">{p.sector}</span>
              </h2>
              <Link
                href={`/projects?sector=${sectorSlug(p.sector)}`}
                className="shrink-0 border-b border-ink pb-1 text-sm hover:border-clay hover:text-clay"
              >
                View all →
              </Link>
            </div>
            <ul className="mt-10 grid gap-6 sm:grid-cols-3">
              {related.map((r) => (
                <li key={r.slug}>
                  <Link href={`/projects/${r.slug}`} className="group block">
                    <div className="relative aspect-[4/3] overflow-hidden bg-sand">
                      <Image
                        src={coverOf(r).src}
                        alt=""
                        fill
                        sizes="(min-width: 640px) 33vw, 100vw"
                        className="object-cover transition-transform duration-[1.4s] ease-out-expo group-hover:scale-[1.05]"
                      />
                    </div>
                    <h3 className="mt-4 font-serif text-xl group-hover:text-clay">{r.name}</h3>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <nav aria-label="More projects" className="grid bg-ink text-paper md:grid-cols-2">
        {[
          { label: "Previous project", p: prev, align: "" },
          { label: "Next project", p: next, align: "md:text-right md:items-end" },
        ].map(({ label, p: q, align }) => (
          <Link
            key={label}
            href={`/projects/${q.slug}`}
            className={`group relative flex min-h-[260px] flex-col justify-end overflow-hidden border-paper/10 p-8 md:p-12 md:[&:first-child]:border-r ${align}`}
          >
            <Image
              src={coverOf(q).src}
              alt=""
              fill
              sizes="50vw"
              className="object-cover opacity-30 transition duration-700 group-hover:scale-105 group-hover:opacity-50"
            />
            <span className="relative text-xs uppercase tracking-[0.3em] text-paper/60">
              {label === "Previous project" ? "← " : ""}
              {label}
              {label === "Next project" ? " →" : ""}
            </span>
            <span className="relative mt-3 font-serif text-3xl md:text-4xl">{q.name}</span>
          </Link>
        ))}
      </nav>
    </main>
  );
}
