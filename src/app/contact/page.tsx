import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import ContactForm from "@/components/ContactForm";
import ContactDetails from "@/components/ContactDetails";
import SectionLabel from "@/components/ui/SectionLabel";
import Reveal from "@/components/ui/Reveal";
import { contact } from "@/lib/content";

export const metadata: Metadata = {
  title: "Contact",
  description: `Start a project with Beglin Woods Architects. Studio at ${contact.street}, Nairobi. Call ${contact.phones[0]}.`,
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <main>
      <PageHero
        eyebrow="Contact"
        title={
          <>
            Let&apos;s talk about <span className="italic text-clay">your site.</span>
          </>
        }
        intro="Tell us about the project: where it is, what it needs to do, and roughly when. A Director will get back to you."
        compact
      />

      <section className="bg-ink px-6 pb-28 pt-8 text-paper md:px-10 md:pb-40">
        <div className="mx-auto grid max-w-[1600px] gap-20 border-t border-paper/15 pt-16 lg:grid-cols-[1.2fr_1fr]">
          <div>
            <h2 className="mb-10 font-serif text-3xl">Send an enquiry</h2>
            <ContactForm />
          </div>
          <div>
            <h2 className="mb-10 font-serif text-3xl">Visit or call</h2>
            <ContactDetails />
          </div>
        </div>
      </section>

      <section id="careers" className="px-6 py-28 md:px-10 md:py-40">
        <div className="mx-auto grid max-w-[1600px] gap-12 lg:grid-cols-[1fr_1.2fr]">
          <div>
            <SectionLabel index="02">Careers</SectionLabel>
            <Reveal>
              <h2 className="mt-6 font-serif text-5xl font-light leading-[1.02] tracking-tight md:text-6xl">
                Work with <span className="italic text-clay">us.</span>
              </h2>
            </Reveal>
          </div>
          <Reveal delay={0.1}>
            <div className="space-y-5 text-lg leading-relaxed text-ink/80">
              <p>
                We are a small team, so we do not advertise often. We are always glad to hear from
                architects, technicians, interior designers and students who care about detail.
              </p>
              <p>
                Choose &ldquo;Careers / job application&rdquo; in the form above, or email{" "}
                <a className="text-clay-deep underline-offset-4 hover:underline" href={`mailto:${contact.email}`}>
                  {contact.email}
                </a>{" "}
                with a short CV and a few pages of your work (under 10&nbsp;MB, please).
              </p>
            </div>
          </Reveal>
        </div>
      </section>
    </main>
  );
}
