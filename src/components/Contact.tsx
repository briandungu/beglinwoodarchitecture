import SectionLabel from "./ui/SectionLabel";
import Reveal from "./ui/Reveal";
import ContactForm from "./ContactForm";
import ContactDetails from "./ContactDetails";

/** Homepage closing section: headline, enquiry form and studio details. */
export default function Contact() {
  return (
    <section id="contact" className="bg-ink px-6 py-28 text-paper md:px-10 md:py-40">
      <div className="mx-auto max-w-[1600px]">
        <SectionLabel index="08" light>
          Start a project
        </SectionLabel>
        <Reveal>
          <h2 className="mt-6 font-serif text-[13vw] font-light leading-[0.92] tracking-[-0.03em] md:text-[7.5vw]">
            Let&apos;s design <span className="italic text-clay">something lasting.</span>
          </h2>
        </Reveal>

        <div className="mt-20 grid gap-20 lg:grid-cols-[1.2fr_1fr]">
          <ContactForm />
          <ContactDetails />
        </div>
      </div>
    </section>
  );
}
