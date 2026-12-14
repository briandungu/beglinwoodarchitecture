import type { Metadata } from "next";
import { Suspense } from "react";
import PageHero from "@/components/PageHero";
import ProjectsBrowser from "@/components/ProjectsBrowser";
import { projects } from "@/lib/projects";

export const metadata: Metadata = {
  title: "Projects",
  description: `${projects.length} hotels, lodges, homes, apartments, offices, schools, hospitals and commercial buildings designed by Beglin Woods Architects across East Africa.`,
  alternates: { canonical: "/projects" },
};

export default function ProjectsPage() {
  return (
    <main>
      <PageHero
        eyebrow={`Projects · ${projects.length} buildings`}
        title={
          <>
            Built across <span className="italic text-clay">East Africa.</span>
          </>
        }
        intro="Each building comes from its own brief. We avoid architectural stereotypes and design for the climate, culture and economics of every site."
        image="/images/projects/ol-seki-hemingways-mara/3.jpg"
        compact
      />
      <Suspense fallback={<div className="min-h-[60vh]" />}>
        <ProjectsBrowser />
      </Suspense>
    </main>
  );
}
