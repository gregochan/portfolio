/**
 * Content for the portfolio site. Edit copy, projects and process phases here.
 * Images live in /public/work; a project can show a looping video instead of an image
 * (set `video`, keep `image` as its poster).
 */

export type Discipline = "Brand Identity" | "Packaging" | "Environmental" | "Motion & Digital" | "Editorial";

export interface Project {
  slug: string;
  name: string;
  category: string;
  tags: string[];
  disciplines: Discipline[];
  image: string;
  video?: string;
  /** Shown on the home page. Order matters: the first four featured projects fill the home grid. */
  featured?: boolean;
  href: string;
  summary: string;
}

export const site = {
  name: "Gregory Chan",
  role: "Graphic & brand designer",
  location: "Vancouver, BC",
  timeZone: "America/Vancouver",
  email: "hello@gregorychan.info",
  linkedin: "https://linkedin.com/in/gregochan",
  archive: "https://www.gregorychan.info",
  resume: "/resume",
  availability: "Open to new projects from January 2027.",
  about:
    "I'm Gregory, a graphic and brand designer in Vancouver. I build identities and experiences across {screens, spaces and campaigns} — from the first logo sketch to the hoarding on the street, and the code behind the website.",
};

const archive = (path: string) => `https://www.gregorychan.info/home/${path}`;

export const projects: Project[] = [
  {
    slug: "rinoart",
    name: "RINOART",
    category: "Brand Identity & Packaging",
    tags: ["Brand Identity", "Packaging", "Bilingual Type"],
    disciplines: ["Brand Identity", "Packaging"],
    image: "/work/rinoart.webp",
    featured: true,
    href: archive("rinoart"),
    summary: "A refined rhinoceros mark, bilingual typography and an identity carried across packaging and digital.",
  },
  {
    slug: "teases",
    name: "Teases",
    category: "Jewelry Branding & Packaging",
    tags: ["Brand Identity", "Packaging", "Typography"],
    disciplines: ["Brand Identity", "Packaging"],
    image: "/work/teases.webp",
    featured: true,
    href: archive("teases"),
    summary: "Jewelry branding that pairs refined typography with Chinese cultural references.",
  },
  {
    slug: "millennium-city",
    name: "Millennium City",
    category: "Environmental Graphics",
    tags: ["Hoarding", "3D", "Forced Perspective"],
    disciplines: ["Environmental"],
    image: "/work/millennium-city.webp",
    featured: true,
    href: archive("milleninum-city-hoarding"),
    summary: "Hoarding in Hong Kong using forced perspective and 3D-rendered office objects.",
  },
  {
    slug: "pit-garage",
    name: "Pit Garage",
    category: "Motorsport",
    tags: ["Brand Identity", "Livery", "Apparel"],
    disciplines: ["Brand Identity"],
    image: "/work/pit-garage.webp",
    featured: true,
    href: archive("pit-garage"),
    summary: "Bold typography and a versatile logo for an LA performance workshop, from race cars to apparel.",
  },
  {
    slug: "aura",
    name: "Aura Athletics",
    category: "Fitness & Digital Tools",
    tags: ["Creative Direction", "Motion", "Product"],
    disciplines: ["Brand Identity", "Motion & Digital"],
    image: "/work/aura-poster.webp",
    video: "/work/aura.mp4",
    href: archive("aura"),
    summary: "Identity, motion, interior concepts and the Aura Studio content tool.",
  },
  {
    slug: "skintrain",
    name: "SkinTrain",
    category: "Men's Skincare",
    tags: ["Brand Identity", "Packaging", "Concept"],
    disciplines: ["Brand Identity", "Packaging"],
    image: "/work/skintrain.webp",
    href: archive("skintrain"),
    summary: "Athletic typography, skin-tone colours and a clear product hierarchy.",
  },
  {
    slug: "sportsmedics",
    name: "Sportsmedics",
    category: "Physiotherapy",
    tags: ["Brand Identity", "Signage"],
    disciplines: ["Brand Identity", "Environmental"],
    image: "/work/sportsmedics.webp",
    href: archive("sportsmedics"),
    summary: "Motion-inspired graphics across signage, print and digital for a Hong Kong physiotherapy centre.",
  },
  {
    slug: "d10cesan",
    name: "D10CESAN",
    category: "Alumni Anniversary",
    tags: ["Wordmark", "Merchandise"],
    disciplines: ["Brand Identity"],
    image: "/work/d10cesan.webp",
    href: archive("d10cesan"),
    summary: "A custom anniversary wordmark and merchandise for the Diocesan Boys' School Class of 2010.",
  },
  {
    slug: "hong-kong",
    name: "Hong Kong: 20 Years of Struggle",
    category: "Editorial & Installation",
    tags: ["Editorial", "Installation"],
    disciplines: ["Editorial"],
    image: "/work/hong-kong.webp",
    href: archive("hong-kong-20-years-of-struggle"),
    summary: "Editorial design and an interactive umbrella installation about the city's changing identity.",
  },
];

export const disciplines: Discipline[] = ["Brand Identity", "Packaging", "Environmental", "Motion & Digital", "Editorial"];

export const services = [
  {
    title: "Brand launch & refresh",
    body: "Positioning, logo systems, typography, packaging and brand guidelines, with assets for digital and physical use.",
  },
  {
    title: "Campaign & graphic design",
    body: "Key visuals, social content, presentations, motion and print — a coordinated set your team can use across channels.",
  },
  {
    title: "Environmental graphics",
    body: "Hoarding, wayfinding, signage and installation graphics. Site and scale guide the design, from concept to production artwork.",
  },
  {
    title: "Design support for teams",
    body: "Freelance and contract support for agencies and in-house teams: rollouts, presentations, campaigns and more.",
  },
];

export const phases = [
  {
    name: "Understand",
    body: "Every project starts by listening. I dig into the business, the audience and what already exists, so the work answers a real problem instead of a brief's guess.",
    footer: "Listen, research, audit",
  },
  {
    name: "Shape",
    body: "Strategy gives the work a direction: how the brand should look, sound and behave. We agree on it together before anything gets polished.",
    footer: "Strategy, positioning, direction",
  },
  {
    name: "Make",
    body: "This is where the strategy turns into something you can hold. Logos, type, colour, campaigns and spaces — designed as one system, so every piece looks like it belongs.",
    footer: "Identity, campaigns, spaces, code",
  },
  {
    name: "Grow",
    body: "A brand keeps living after launch. Guidelines, templates and ongoing support keep it consistent as your team and channels grow.",
    footer: "Guidelines, rollout, support",
  },
];

/** Status-bar line by local hour in Vancouver. Swap these for your own voice. */
export function statusLine(hour: number) {
  if (hour < 7) return "Asleep. Probably dreaming in Pantone.";
  if (hour < 10) return "Coffee first, then kerning.";
  if (hour < 13) return "In the studio, deep in it.";
  if (hour < 14) return "Out for lunch, back soon.";
  if (hour < 18) return "Designing. Replies by tonight.";
  if (hour < 22) return "Off the clock, back tomorrow.";
  return "Asleep. Probably dreaming in Pantone.";
}
