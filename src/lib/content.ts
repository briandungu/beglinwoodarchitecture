// Site copy in one typed module. Text is drawn from the firm's existing site
// (beglinwoods.com) and its published interviews, tightened for the web.
import type { SectorName } from "./types";

export type NavLink = { label: string; href: string };

export type Slide = { src: string; project: string; slug: string; alt: string };

export type Service = { title: string; text: string };

export type Step = { title: string; text: string };

export type Director = {
  name: string;
  role: string;
  photo: string;
  short: string;
  bio: string[];
};

export const FOUNDED = 1991;

/** Main navigation. Page links, plus homepage sections marked with "/#". */
export const nav: NavLink[] = [
  { label: "Projects", href: "/projects" },
  { label: "Sectors", href: "/#sectors" },
  { label: "Studio", href: "/about" },
  { label: "Approach", href: "/about#approach" },
  { label: "News", href: "/news" },
];

export const contactLink: NavLink = { label: "Contact", href: "/contact" };

export const heroSlides: Slide[] = [
  {
    src: "/images/projects/anjarwalla-residence/1.jpg",
    project: "Anjarwalla Residence",
    slug: "anjarwalla-residence",
    alt: "A stone residence lit up at dusk behind a sweeping driveway",
  },
  {
    src: "/images/projects/ol-seki-hemingways-mara/1.jpg",
    project: "Ol Seki Hemingways Mara",
    slug: "ol-seki-hemingways-mara",
    alt: "Aerial view of a safari camp set into the Maasai Mara bush",
  },
  {
    src: "/images/projects/shilen-thakkerar-private-residence/3.jpg",
    project: "Shilen Thakkerar Private Residence",
    slug: "shilen-thakkerar-private-residence",
    alt: "Timber-gabled house with tall glazing above an infinity pool",
  },
  {
    src: "/images/projects/icea-headquarters-scheme/1.jpg",
    project: "ICEA Headquarters Scheme",
    slug: "icea-headquarters-scheme",
    alt: "Curved glass office tower rising above trees in Nairobi",
  },
];

export const manifesto =
  "We are extremely design oriented. Every project, however small, is designed, detailed and built to the highest possible standards — accessible, enjoyable, economical, and ready to adapt and grow.";

/** One-line description and representative project for each sector. */
export const sectorDetails: Record<SectorName, { blurb: string; image: string }> = {
  "Hotels and Lodges": {
    blurb: "Safari camps to city hotels",
    image: "/images/projects/ol-seki-hemingways-mara/2.jpg",
  },
  "Residential Houses": {
    blurb: "Family homes, estates and villas",
    image: "/images/projects/thairo-private-residence/1.jpg",
  },
  "Residential Apartments": {
    blurb: "Award-winning high-rise living",
    image: "/images/projects/riara-road-apartments/3.jpg",
  },
  "Offices and Fit Outs": {
    blurb: "Headquarters, embassies and fit-outs",
    image: "/images/projects/fortis-offices/1.jpg",
  },
  Commercial: {
    blurb: "Showrooms, factories and print works",
    image: "/images/projects/bidco-oil-factory/2.jpg",
  },
  Educational: {
    blurb: "Universities, libraries and schools",
    image: "/images/projects/amref-international-university/1.jpg",
  },
  "Healthcare and Research": {
    blurb: "Hospitals and laboratory complexes",
    image: "/images/projects/ilri-offices/1.jpg",
  },
};

export const services: Service[] = [
  {
    title: "Architecture",
    text: "Design that answers Kenya's climate, culture and economics, so no two buildings are alike.",
  },
  {
    title: "Interior Design",
    text: "Interiors detailed to the same standard as the building around them, from hotel suites to boardrooms.",
  },
  {
    title: "Master Planning",
    text: "Plans for estates, campuses and resorts that leave room for adaptation and extension.",
  },
  {
    title: "Project Management",
    text: "Regular site supervision that holds quality, cost and programme from groundbreaking to handover.",
  },
  {
    title: "Consortium Consultancy",
    text: "Consultants chosen for what each can add, and coordinated as one team on complex projects.",
  },
  {
    title: "Cost Control",
    text: "Budgets watched at every stage. No contract sum rises without the client's approval.",
  },
];

export const steps: Step[] = [
  {
    title: "The brief",
    text: "Clients join the design team to develop the brief and set the economic criteria for the job.",
  },
  {
    title: "Concept",
    text: "Our Directors sketch every concept, then model and refine it in 3D until it is right.",
  },
  {
    title: "Contract drawings",
    text: "The drawing office produces construction drawings, reviewed with our consultants.",
  },
  {
    title: "On site",
    text: "Our supervision team visits site regularly, keeping quality high and projects on time.",
  },
];

export const directors: Director[] = [
  {
    name: "David Beglin",
    role: "Founder, Director",
    photo: "/images/directors/david-beglin.jpg",
    short: "Practising in Kenya and East Africa since 1974.",
    bio: [
      "David Beglin has worked as an architect in Kenya and East Africa since 1974. He qualified in 1972 with a degree in architecture from University College Dublin and worked in London until 1974.",
      "He held senior positions in some of Kenya's most prominent practices before forming his own in 1988, which merged with Simon Woods Architects in 1991 to form Beglin Woods.",
    ],
  },
  {
    name: "Simon Woods",
    role: "Founder, Director",
    photo: "/images/directors/simon-woods.jpg",
    short: "Practising in Nigeria and East Africa since 1977.",
    bio: [
      "Simon Woods qualified in 1976 with a degree in architecture from the University of Newcastle upon Tyne. After a year with a construction company in Nigeria he moved to Kenya to join Richard Hughes & Partners.",
      "He formed his own practice in 1980 and worked on a range of major projects through the 1980s before the 1991 merger that created Beglin Woods.",
    ],
  },
  {
    name: "Katherine Mung'au",
    role: "Director",
    photo: "/images/directors/katherine-mungau.jpg",
    short: "Joined in 2003; named in Kenya's Top 40 Under 40.",
    bio: [
      "Katherine Mung'au joined Beglin Woods in 2003 as an architectural assistant and grew swiftly into a key Director of the practice.",
      "She runs major projects in the office and was selected for Kenya's Top 40 Under 40.",
    ],
  },
  {
    name: "Kunal Patel",
    role: "Director",
    photo: "/images/directors/kunal-patel.jpg",
    short: "Director since 2012, leading design teams.",
    bio: [
      "Kunal Patel became a Director in 2012, alongside Katherine Mung'au, allowing the practice to field a full design team on every new project.",
      "Like each Director, Kunal generates concept design work and models it in 3D before it passes to the drawing office.",
    ],
  },
];

export const timeline = [
  { year: "1974", text: "David Beglin begins practising architecture in Kenya." },
  { year: "1980", text: "Simon Woods forms his own practice in Nairobi." },
  { year: "1988", text: "David Beglin forms his own practice." },
  { year: "1991", text: "The two practices merge as Beglin Woods Architects." },
  { year: "2003", text: "Katherine Mung'au joins as an architectural assistant." },
  { year: "2012", text: "Katherine Mung'au and Kunal Patel become Directors." },
  { year: "2017", text: "Capital M wins three Kenya categories at the African Property Awards." },
  { year: "2023", text: "The Dusit Princess Hotel Nairobi is completed." },
];

export const team = [
  { name: "Xan Woods", role: "Architectural Designer & Visual Specialist" },
  { name: "Ilbert Abiri", role: "Construction Management" },
  { name: "Kimani Muchene", role: "Account Manager" },
  { name: "Libby Munene", role: "Administration" },
  { name: "Aaron Ogutu", role: "Technician" },
  { name: "Odoya B. Goga", role: "Technician" },
  { name: "William Sishia", role: "Technician" },
  { name: "Victor Okello", role: "Technician" },
  { name: "Peter Njihia", role: "Technician" },
  { name: "James Mwangi", role: "Technician" },
  { name: "George Bondi", role: "Technician" },
  { name: "Maurice Ogalo", role: "Technician" },
];

export const contact = {
  street: "82 Miotoni Road, Karen",
  postal: "P. O. Box 22759 – 00400, Nairobi, Kenya",
  phones: ["+254 734 623 855", "+254 722 201 185"],
  email: "info@beglinwoods.com",
  facebook: "https://www.facebook.com/beglinwoods",
  twitter: "https://twitter.com/BeglinWoods",
  mapSrc: "https://www.google.com/maps?q=82+Miotoni+Road,+Karen,+Nairobi&output=embed",
  mapLink: "https://www.google.com/maps/search/?api=1&query=82+Miotoni+Road,+Karen,+Nairobi",
};
