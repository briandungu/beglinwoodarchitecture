import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import Directors from "@/components/Directors";
import Process from "@/components/Process";
import Services from "@/components/Services";
import SectionLabel from "@/components/ui/SectionLabel";
import Reveal from "@/components/ui/Reveal";
import { FOUNDED, team, timeline } from "@/lib/content";

export const metadata: Metadata = {
  title: "About the studio",
  description:
    "Beglin Woods Architects was formed in Nairobi in 1991. Meet the four Directors and the team, and see how a project moves from brief to site.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <main>
      <PageHero
        eyebrow={`About · Nairobi since ${FOUNDED}`}
        title={
          <>
            A small studio with <span className="italic text-clay">a long reach.</span>
          </>
        }
        intro="Architects, interior designers and project managers working from Karen, Nairobi, on buildings across East Africa."
        image="/images/projects/amref-international-university/2.jpg"
      />

      <section id="story" className="px-6 py-28 md:px-10 md:py-40">
        <div className="mx-auto grid max-w-[1600px] gap-16 lg:grid-cols-[1fr_1.1fr]">
          <div>
            <SectionLabel index="01">Our story</SectionLabel>
            <Reveal>
              <h2 className="mt-6 font-serif text-5xl font-light leading-[1.02] tracking-tight md:text-6xl">
                Two practices, <span className="italic text-clay">one studio.</span>
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <div className="mt-8 max-w-xl space-y-5 text-lg leading-relaxed text-ink/80">
                <p>
                  In 1991 the practices of David Beglin and Simon Woods merged to form Beglin Woods
                  Architects. Between them they had already spent close to two decades designing in
                  Kenya and Nigeria.
                </p>
                <p>
                  The studio has stayed deliberately small, with fewer than twenty people working
                  from one office in Nairobi. Its buildings, though, run from safari camps in the
                  Maasai Mara to laboratories, universities and city towers.
                </p>
                <p>
                  Each project starts from its own brief. We avoid architectural stereotypes and
                  favour a small range of simple, low-maintenance materials that suit the climate.
                </p>
              </div>
            </Reveal>
            <Reveal delay={0.15}>
              <div className="relative mt-12 aspect-[4/3] overflow-hidden bg-sand">
                <Image
                  src="/images/projects/capital-m-apartments/1.jpg"
                  alt="Capital M Apartments, Nairobi"
                  fill
                  sizes="(min-width: 1024px) 45vw, 100vw"
                  className="object-cover"
                />
              </div>
            </Reveal>
          </div>

          <ol className="relative border-l border-ink/15 lg:mt-24">
            {timeline.map((t, i) => (
              <li key={t.year} className="relative pb-12 pl-10 last:pb-0">
                <span className="absolute -left-[5px] top-2 h-[9px] w-[9px] rounded-full bg-clay" />
                <Reveal delay={i * 0.04} y={24}>
                  <p className="font-serif text-4xl text-clay md:text-5xl">{t.year}</p>
                  <p className="mt-2 max-w-md text-lg leading-relaxed text-ink/80">{t.text}</p>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <div className="bg-sand/60">
        <Directors detailed />
      </div>

      <section id="team" className="px-6 py-28 md:px-10 md:py-40">
        <div className="mx-auto max-w-[1600px]">
          <SectionLabel index="03">The team</SectionLabel>
          <Reveal>
            <h2 className="mt-6 max-w-3xl font-serif text-5xl font-light leading-[1.02] tracking-tight md:text-6xl">
              Drawing office, site and <span className="italic text-clay">studio.</span>
            </h2>
          </Reveal>
          <ul className="mt-14 grid border-t border-ink/15 sm:grid-cols-2 lg:grid-cols-4">
            {team.map((m) => (
              <li key={m.name} className="border-b border-ink/15 py-6 sm:pr-6">
                <p className="font-serif text-2xl">{m.name}</p>
                <p className="mt-1 text-sm text-stone">{m.role}</p>
              </li>
            ))}
          </ul>
          <p className="mt-10 text-stone">
            Want to join us?{" "}
            <Link href="/contact#careers" className="text-clay-deep underline-offset-4 hover:underline">
              Read about careers →
            </Link>
          </p>
        </div>
      </section>

      <Process index="04" />
      <Services index="05" />
    </main>
  );
}
