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
  /** Canonical address of this site. Case studies still live on the archive until they move. */
  url: "https://gggg.studio",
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

/** Home-page service rows. The first is the main offer, detailed on /services. */
export const services = [
  {
    title: "Brand & website, built together",
    body: "For small and medium businesses: a new identity and the website that carries it, set up to be found on Google and in AI answers, with custom tools where they save you time.",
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

/** The main offer on /services: one project, four parts that are usually bought from four different people. */
export const offer = {
  title: "Brand & website, built together",
  lede: "Most small businesses buy their brand from one studio, their website from another, their SEO from a third and their booking or quoting tool from whoever is cheapest. The pieces never quite match. I do them as one project, so the brand, the site and the tools behave like one thing.",
  parts: [
    {
      name: "Brand",
      body: "Positioning, name and voice where needed, logo system, type, colour and the rules that hold it together.",
      items: ["Positioning & voice", "Logo system", "Typography & colour", "Brand guidelines", "Templates for your team"],
    },
    {
      name: "Website",
      body: "Designed around the brand and built in modern code, fast on phones and easy for you to update.",
      items: ["Site structure & copy guidance", "Design", "Build (Next.js)", "Content editing set-up", "Launch & hosting"],
    },
    {
      name: "Search & AI visibility",
      body: "SEO for Google, and GEO — making your business clear enough that AI assistants such as ChatGPT and Google's AI answers can understand and cite it.",
      items: ["Technical SEO", "Structured data", "Content people (and AI) can quote", "Local search set-up", "Measurement"],
    },
    {
      name: "Custom tools",
      body: "When a task keeps eating your week, a small tool can take it over: content templates, quote or booking flows, an internal dashboard.",
      items: ["Workflow review", "Tool design", "Build (React, Supabase)", "Training & handover"],
      note: "Optional — only when it pays for itself.",
    },
  ],
  fit: [
    "You're a small or medium business that has outgrown its first logo and website.",
    "You'd rather work with one person who sees the whole picture than manage several vendors.",
    "You want people to find you — on Google, on maps and in AI answers — not just a nicer-looking site.",
  ],
};

export const otherServices = [
  {
    title: "Brand identity",
    body: "Identity on its own, for new ventures or a refresh: logo systems, typography, colour, packaging and guidelines.",
  },
  {
    title: "Campaign & graphic design",
    body: "Key visuals, social content, presentations and print — a coordinated set your team can use across channels.",
  },
  {
    title: "Motion & 3D",
    body: "Animated brand assets, product and space visualisation, and social loops, made in After Effects and Blender.",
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

export const faqs = [
  {
    q: "Do I need all four parts?",
    a: "No. Most projects are brand and website together; search is built into every site I make; custom tools only come in when there's a clear, repeated task they would take off your plate. If you only need one part, that's fine too.",
  },
  {
    q: "What is GEO?",
    a: "Generative engine optimisation: making your business easy for AI assistants to understand and recommend. In practice it means clear, specific content, consistent information about you across the web, and structured data search engines can read. It builds on good SEO rather than replacing it.",
  },
  {
    q: "Can you work with my existing brand or website?",
    a: "Yes. If the brand still works, I'll build on it. If the site is on a platform you want to keep, we can talk about what's possible there.",
  },
  {
    q: "Who builds the website and the tools?",
    a: "I do — design and code. I build in React and Next.js, with Supabase for data, and bring in specialists if a project needs something beyond that. You'll always know who is working on what.",
  },
  {
    q: "How do we start?",
    a: "Send a note through the contact form. We'll have a short call about the business and what's not working, and I'll come back with a proposed scope, timeline and fee.",
  },
];

/** About page. Facts come from the résumé; edit freely. */
export const about = {
  lede: "Graphic and brand designer in Vancouver. I design identities, campaigns and spaces — and build the websites and tools that go with them.",
  story: [
    "I studied graphic design at ArtCenter College of Design in Pasadena, then spent three years at M Moser Associates in Hong Kong, a global workplace design firm, working on proposals, campaigns, design systems and environmental graphics.",
    "In 2022 I moved to Vancouver, still with M Moser, where I lead creative work for enterprise clients — brand narratives, motion and 3D, and the templates and tools that let global teams make their own on-brand work.",
    "Alongside that I've freelanced since 2017, for small businesses and new ventures: identities, packaging, campaigns and, more and more, the code behind them. For Aura Athletics I built Aura Studio, a tool that lets the owner make on-brand social posts from a phone in minutes.",
    "That mix is what I offer now: a designer who can take a business from the first logo sketch to a website that's found, and the small tools that keep it running.",
  ],
  experience: [
    { role: "Senior Graphic Designer / Creative Design Lead", org: "M Moser Associates", place: "Vancouver", years: "2022 – now" },
    { role: "Graphic Designer / Experience Design Lead", org: "M Moser Associates", place: "Hong Kong", years: "2021 – 2022" },
    { role: "Graphic Designer / Production Assistant", org: "M Moser Associates", place: "Hong Kong", years: "2019 – 2021" },
    { role: "Freelance graphic, motion & brand designer", org: "Independent", place: "Worldwide", years: "2017 – now" },
  ],
  education: [
    { role: "BFA, Graphic Design", org: "ArtCenter College of Design", place: "Pasadena", years: "2013 – 2017" },
    { role: "Humanities studies", org: "Foothill College", place: "Los Altos Hills", years: "2011 – 2013" },
  ],
  tools: [
    { group: "Design", items: "Illustrator, InDesign, Photoshop, Figma" },
    { group: "Motion & 3D", items: "After Effects, Blender" },
    { group: "Build", items: "HTML, CSS, React, Next.js, Supabase, Vercel" },
    { group: "AI", items: "ComfyUI, OpenAI, LangFlow" },
  ],
  languages: "English, Cantonese and Mandarin, fluent. German, conversational.",
};

/** Options on the contact form. */
export const contactNeeds = [
  "Brand identity",
  "Website",
  "SEO / GEO",
  "Custom app or system",
  "Campaign & graphic design",
  "Environmental graphics",
  "Not sure yet",
];
export const contactBudgets = ["Under $5k", "$5k – $15k", "$15k – $40k", "$40k+", "Not sure yet"];
export const contactTimelines = ["As soon as possible", "In 1 – 3 months", "In 3 – 6 months", "Just exploring"];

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
