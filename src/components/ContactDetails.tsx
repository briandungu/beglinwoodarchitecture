import { contact } from "@/lib/content";

/** Address, phones, email and a styled map. Shared by the homepage and /contact. */
export default function ContactDetails({ showMap = true }: { showMap?: boolean }) {
  return (
    <div className="space-y-10">
      <div className="grid gap-8 sm:grid-cols-2">
        <div>
          <p className="text-xs uppercase tracking-[0.25em] text-paper/60">Studio</p>
          <address className="mt-3 not-italic leading-relaxed text-paper/85">
            {contact.street}
            <br />
            {contact.postal}
          </address>
          <a
            href={contact.mapLink}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 inline-block text-sm text-clay-light underline-offset-4 hover:underline"
          >
            Get directions ↗
          </a>
        </div>
        <div>
          <p className="text-xs uppercase tracking-[0.25em] text-paper/60">Talk to us</p>
          <ul className="mt-3 space-y-1 text-paper/85">
            {contact.phones.map((p) => (
              <li key={p}>
                <a className="hover:text-clay" href={`tel:${p.replace(/\s/g, "")}`}>
                  {p}
                </a>
              </li>
            ))}
            <li>
              <a className="hover:text-clay" href={`mailto:${contact.email}`}>
                {contact.email}
              </a>
            </li>
          </ul>
        </div>
      </div>
      {showMap && (
        <div className="relative aspect-[16/10] overflow-hidden border border-paper/15">
          <iframe
            title="Map showing the Beglin Woods studio on Miotoni Road, Karen"
            src={contact.mapSrc}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="absolute inset-0 h-full w-full grayscale invert-[0.9] contrast-[0.9]"
          />
        </div>
      )}
    </div>
  );
}
