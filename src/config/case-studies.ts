/** Case-study pages: copy and gallery for each project in portfolio.ts. */
const DIMS: Record<string, [number, number]> = {
  "aura/01": [1600, 1600],
  "aura/02": [1600, 1600],
  "aura/03": [1600, 1600],
  "aura/04": [1600, 1600],
  "aura/05": [1080, 1620],
  "aura/06": [1080, 1350],
  "aura/07": [1080, 1080],
  "aura/08": [2000, 1125],
  "d10cesan/01": [1600, 1066],
  "d10cesan/02": [1600, 2133],
  "d10cesan/03": [1600, 2133],
  "d10cesan/04": [2000, 1500],
  "d10cesan/05": [1498, 1126],
  "d10cesan/06": [1734, 350],
  "d10cesan/07": [1734, 862],
  "hong-kong/01": [1080, 1080],
  "hong-kong/02": [1536, 2048],
  "hong-kong/03": [2000, 1290],
  "hong-kong/04": [2000, 1294],
  "hong-kong/05": [2000, 1298],
  "hong-kong/06": [2000, 1290],
  "hong-kong/07": [2000, 1294],
  "hong-kong/08": [1600, 1035],
  "hong-kong/09": [1250, 1920],
  "hong-kong/10": [1250, 1920],
  "millennium-city/01": [2000, 1116],
  "millennium-city/02": [1563, 1172],
  "millennium-city/03": [1024, 768],
  "millennium-city/04": [1024, 768],
  "millennium-city/05": [1672, 941],
  "millennium-city/06": [1672, 941],
  "millennium-city/07": [1672, 941],
  "millennium-city/08": [1672, 941],
  "pit-garage/01": [2000, 2000],
  "pit-garage/02": [1080, 732],
  "pit-garage/03": [1080, 1080],
  "rinoart/01": [2000, 1334],
  "rinoart/02": [2000, 1334],
  "rinoart/03": [1500, 1050],
  "rinoart/04": [2000, 1384],
  "skintrain/01": [1920, 1920],
  "skintrain/02": [1920, 1080],
  "skintrain/03": [2000, 1231],
  "sportsmedics/01": [1500, 843],
  "sportsmedics/02": [1500, 1500],
  "sportsmedics/03": [2000, 1094],
  "sportsmedics/04": [1920, 1080],
  "sportsmedics/05": [1920, 1080],
  "sportsmedics/06": [1920, 1080],
  "sportsmedics/07": [1920, 1080],
  "sportsmedics/08": [1920, 1080],
  "teases/01": [2000, 1335],
  "teases/02": [1600, 1600],
  "teases/03": [1600, 1067],
  "teases/04": [2000, 1414],
  "teases/05": [2000, 1414],
  "teases/06": [2000, 1414],
  "teases/07": [2000, 1414],
  "teases/08": [2000, 1414],
};

export interface Shot {
  src: string;
  w: number;
  h: number;
  alt: string;
  /** "full" spans the page; two "half" shots in a row sit side by side. */
  size: "full" | "half";
  caption?: string;
  /** Crop to this aspect ratio (e.g. "4 / 3") so a pair lines up. */
  ratio?: string;
}

export interface CaseSection {
  title: string;
  body: string[];
  shots?: Shot[];
}

export interface CaseStudy {
  /** One-line headline under the project name. */
  headline: string;
  client: string;
  year: string;
  location?: string;
  role: string[];
  /** The opening paragraph, set large. */
  intro: string;
  hero: Shot;
  sections: CaseSection[];
  delivered: string[];
}

const shot = (key: string, alt: string, size: Shot["size"] = "full", caption?: string, ratio?: string): Shot => {
  const [w, h] = DIMS[key];
  return { src: `/work/${key}.webp`, w, h, alt, size, caption, ratio };
};

/** Long-form copy and images for each /work/[slug] page, keyed by project slug. */
export const caseStudies: Record<string, CaseStudy> = {
  rinoart: {
    headline: "Same rhino. Sharper everywhere it shows up.",
    client: "RINOART",
    year: "2026",
    location: "Global",
    role: ["Brand identity", "Logotype", "Packaging"],
    intro:
      "RINOART sells furniture around the world, and people already knew it by its rhinoceros. The job was to make that rhino work harder, not to replace it.",
    hero: shot("rinoart/01", "RINOART packaging tape with the green rhino logotype"),
    sections: [
      {
        title: "The brief",
        body: [
          "The old mark had recognition but didn't scale. Its fine detail broke down on small labels, and the Chinese and English names sat next to each other instead of together.",
        ],
        shots: [shot("rinoart/03", "The original rhino mark beside the refined one", "full", "Before and after")],
      },
      {
        title: "What I did",
        body: [
          "I redrew the rhino as a simpler icon that holds up from a sticker to a shopfront, kept the green family and tuned the tones so they print and display consistently.",
          "Then I drew a logotype where Chinese and English share one structure. Geometric letterforms balance the rhino's organic outline, and a perfectly round O sits at the centre as the anchor.",
        ],
        shots: [
          shot("rinoart/04", "The RINOART logotype in black, dark green and light green", "full", "Logotype"),
          shot("rinoart/02", "Round RINOART stickers on a green surface"),
        ],
      },
    ],
    delivered: ["Rhino icon", "Bilingual logotype", "Colour refinement", "Packaging", "Digital assets"],
  },

  teases: {
    headline: "Playful, intricate and carefully made. Like the name says.",
    client: "Teases 戲玲瓏",
    year: "2025",
    role: ["Brand identity", "Packaging", "Guidelines"],
    intro:
      "Teases is a boutique fine-jewelry brand. Its Chinese name, 戲玲瓏 (xì líng lóng), means playful, intricate and carefully crafted, and that became the brief.",
    hero: shot("teases/03", "Teases storefront window with the brand's ribbon motif"),
    sections: [
      {
        title: "The brief",
        body: [
          "The brand had charm but no system. The logo, the packaging and the shop each spoke a little differently, and none of it felt as considered as the jewelry itself.",
        ],
        shots: [shot("teases/01", "Teases shopping bag in deep red with a gold ribbon")],
      },
      {
        title: "What I did",
        body: [
          "I refined the logo and built a packaging language around soft contrast, fine typography and ornament used sparingly. It reads as heritage without looking old, and premium without getting fussy.",
          "A brand guideline keeps it all consistent, from the gift box to the shop window.",
        ],
        shots: [
          shot("teases/02", "Red Teases gift box with a repeating line pattern", "half", undefined, "2000 / 1414"),
          shot("teases/04", "Brand guideline page showing the Teases logomark", "half"),
          shot("teases/06", "Brand guideline page showing the colour palette", "half"),
          shot("teases/08", "Brand guideline page showing patterns and graphics", "half"),
        ],
      },
    ],
    delivered: ["Logo refinement", "Packaging system", "Visual motifs", "Brand guidelines", "Retail applications"],
  },

  "millennium-city": {
    headline: "An office building, floating out of itself.",
    client: "Sun Hung Kai Properties",
    year: "2022",
    location: "Hong Kong",
    role: ["Concept", "Graphic design", "3D imagery"],
    intro:
      "Millennium City 1 in Kwun Tong was getting a new facade. While the work went on, the hoarding had to tell the street that something better was coming.",
    hero: shot("millennium-city/01", "Millennium City 1 hoarding lit up at night"),
    sections: [
      {
        title: "The brief",
        body: [
          "People see this building from two places: the pavement, and the elevated MTR platform across the road. The graphics had to work from both, at the scale of the building, for months.",
        ],
        shots: [
          shot("millennium-city/02", "The hoarding seen from street level", "half"),
          shot("millennium-city/04", "The hoarding seen from across the road, under the railway", "half"),
        ],
      },
      {
        title: "What I did",
        body: [
          "I used forced perspective and 3D-rendered office objects that seem to float out of the building, lit as if they were really there. Gradient backgrounds tie the panels together, and short lines like “COMING SOON” and “BRAND NEW LOOK” do the talking.",
          "The views below are AI reconstructions of the panels on site, made from the original artwork.",
        ],
        shots: [
          shot("millennium-city/07", "The “Brand new look” panel", "full"),
          shot("millennium-city/05", "The “New vibe” panel", "half"),
          shot("millennium-city/06", "The “Lead the future” panel", "half"),
        ],
      },
    ],
    delivered: ["Hoarding concept", "Large-format graphics", "3D-rendered imagery", "Site-specific layouts"],
  },

  "pit-garage": {
    headline: "A logo you can read at race speed.",
    client: "Pit Garage",
    year: "2021",
    location: "Los Angeles",
    role: ["Brand identity", "Logo design"],
    intro:
      "Pit Garage has done race prep, tuning and performance parts in Los Angeles since 2009. Its reputation had grown. Its logo hadn't.",
    hero: shot("pit-garage/02", "Race car in Pit Garage livery on track"),
    sections: [
      {
        title: "The brief",
        body: [
          "The mark had to hold up on a car going past at speed, on vinyl, on a T-shirt and etched into an engine part, often in a single colour.",
        ],
      },
      {
        title: "What I did",
        body: [
          "Bold, slanted letterforms carry the motion. The logo stays legible at a glance and works entirely in one colour, so it can be cut, printed, stitched or engraved without a new version each time.",
        ],
        shots: [
          shot("pit-garage/01", "The Pit Garage logo: slanted black capitals over a bar", "half"),
          shot("pit-garage/03", "Pit Garage decal on a race car's engine bay", "half"),
        ],
      },
    ],
    delivered: ["Logo", "One-colour system", "Livery & vinyl", "Apparel", "Parts marking"],
  },

  aura: {
    headline: "One brand, from the phone screen to the gym floor.",
    client: "Aura Athletics",
    year: "2025",
    location: "Hong Kong",
    role: ["Brand strategy", "Creative direction", "Identity", "Web app", "Interior design & build"],
    intro:
      "Aura Athletics is a Hyrox training brand in Hong Kong. I took it from positioning to identity, then into a custom content tool and the training space itself.",
    hero: shot("aura/07", "Aura Athletics neon sign on a concrete column"),
    sections: [
      {
        title: "The identity",
        body: [
          "Hyrox is hard, loud and fast, so the brand is too: distorted type, deep contrast, raw textures and a gradient mark that shifts like a body in motion. Promo graphics and motion studies set the tone for everything after.",
        ],
        shots: [
          shot("aura/01", "The Aura Athletics gradient mark on black", "half"),
          shot("aura/02", "Social post: athlete with a medicine ball behind the Aura mark", "half"),
          shot("aura/05", "Poster: Limits are for breaking", "half"),
          shot("aura/06", "Poster: Built from the ground up", "half"),
        ],
      },
      {
        title: "Aura Studio",
        body: [
          "A brand is hard to keep consistent when one person makes everything. Aura Studio is a web app I designed that turns the brand's type, colour and layout rules into templates for social posts, posters and motion.",
          "The founder makes the content. The system keeps it on brand.",
        ],
      },
      {
        title: "The space",
        body: [
          "The gym is part of the identity, not an afterthought. Exposed concrete, black turf, brutalist lighting and high-contrast moments carry the same raw energy into the room.",
          "The space was designed and built with Hallwicks Design Limited.",
        ],
        shots: [shot("aura/08", "Top-down render of the gym with black turf and training zones")],
      },
    ],
    delivered: ["Brand strategy", "Visual identity", "Promo & motion", "Aura Studio web app", "Interior design & build"],
  },

  skintrain: {
    headline: "Skincare that looks like it trains.",
    client: "SkinTrain",
    year: "2022",
    role: ["Brand identity", "Packaging"],
    intro:
      "SkinTrain is a men's skincare concept for active routines: protection and tone-up, made for people who'd rather be outside.",
    hero: shot("skintrain/01", "SkinTrain bottles in blue and orange gradients"),
    sections: [
      {
        title: "The brief",
        body: [
          "Men's skincare tends to look either clinical or overstyled. SkinTrain needed to sit between the two: athletic, clean and easy to pick up.",
        ],
      },
      {
        title: "What I did",
        body: [
          "A vertical wordmark and a strong sans-serif carry the movement. Colours come from natural skin tones and from each formula, with gradients and a clear hierarchy, so the range stands out on a crowded shelf and each product is easy to tell apart.",
        ],
        shots: [
          shot("skintrain/02", "SkinTrain bottle rendered in a white studio", "full"),
          shot("skintrain/03", "Building the SkinTrain packaging in 3D software", "full"),
        ],
      },
    ],
    delivered: ["Wordmark", "Packaging system", "Colour by formula", "3D product renders"],
  },

  sportsmedics: {
    headline: "Clinical trust, with more energy.",
    client: "Sportsmedics",
    year: "2023",
    location: "Hong Kong",
    role: ["Brand identity", "Signage", "Guidelines"],
    intro:
      "Sportsmedics is a physiotherapy centre in Hong Kong. With a renovated studio and a younger, more active crowd walking in, the brand had to catch up.",
    hero: shot("sportsmedics/03", "Sportsmedics logo on a blue-to-teal gradient"),
    sections: [
      {
        title: "The brief",
        body: ["Keep the credibility people expect from a clinic, and lose the feeling of a waiting room."],
      },
      {
        title: "What I did",
        body: [
          "Clean type, a confident blue and graphics drawn from movement. The system runs across signage, the studio, print and digital, with guidelines so the team can use it without me.",
          "The result is one consistent presence, and a clinic that now looks like where active people go to get back to it.",
        ],
        shots: [
          shot("sportsmedics/05", "The Sportsmedics symbol, large, on blue", "half"),
          shot("sportsmedics/06", "The Sportsmedics symbol, large, on pale blue", "half"),
          shot("sportsmedics/04", "Leaflet spreads: what is physiotherapy", "half"),
          shot("sportsmedics/07", "Guideline page showing the colour palette", "half"),
        ],
      },
    ],
    delivered: ["Identity system", "Signage", "Print", "Digital", "Brand guidelines"],
  },

  d10cesan: {
    headline: "Ten years, built into the name.",
    client: "Diocesan Boys' School, Class of 2010",
    year: "2021",
    location: "Hong Kong",
    role: ["Wordmark", "Merchandise"],
    intro:
      "Ten years after graduating, the Diocesan Boys' School Class of 2010 got back together. The reunion needed a mark of its own.",
    hero: shot("d10cesan/04", "D10CESAN banner at the anniversary event"),
    sections: [
      {
        title: "The brief",
        body: [
          "Celebratory, personal and instantly recognisable to people who'd sat in the same classrooms, while staying close to the school's own colours.",
        ],
      },
      {
        title: "What I did",
        body: [
          "The 10 replaces the I and O in Diocesan, so the anniversary becomes the structure of the name. Colours come from the school tie, and a bold sans-serif gives the mark enough weight for tote bags, bottles, screens and banners.",
        ],
        shots: [
          shot("d10cesan/06", "The D10CESAN wordmark", "full"),
          shot("d10cesan/02", "Tote bag with the wordmark beside a school tie", "half"),
          shot("d10cesan/03", "Tote bag reading Diocesan Boys' School Class of 2010, 10th anniversary", "half"),
          shot("d10cesan/01", "Classmate carrying the anniversary tote bag", "half"),
          shot("d10cesan/05", "Navy water bottle with the wordmark", "half"),
        ],
      },
    ],
    delivered: ["Anniversary wordmark", "Colour palette", "Merchandise", "Event graphics"],
  },

  "hong-kong": {
    headline: "Twenty years of a city, in a book and under an umbrella.",
    client: "Self-initiated",
    year: "2018",
    role: ["Editorial design", "Interactive installation"],
    intro:
      "An editorial and installation project about how Hong Kong's identity has shifted since the 1997 handover: memory, autonomy, protest and belonging.",
    hero: shot("hong-kong/01", "The yellow Hong Kong book held up on a city street"),
    sections: [
      {
        title: "The book",
        body: [
          "It's written for readers who don't already know the story. Archival material, steady pacing and a bold yellow-and-black palette lead you through colonial history, civic tension and collective identity, leaving room for empathy rather than handing down a verdict.",
        ],
        shots: [
          shot("hong-kong/03", "Spread overview of the book, part one"),
          shot("hong-kong/05", "Spread overview of the book, part two", "half"),
          shot("hong-kong/07", "Spread overview of the book, part three", "half"),
        ],
      },
      {
        title: "The installation",
        body: [
          "The umbrella carries the story into the room. From outside it's a quiet object. Step underneath and sound and visuals switch on, and a symbol of shelter turns into one of tension.",
          "You feel it in your body, not only on the page.",
        ],
        shots: [
          shot("hong-kong/09", "Render of the installation: a visitor under the umbrella, lit yellow", "half"),
          shot("hong-kong/10", "White model render of the umbrella installation", "half"),
        ],
      },
    ],
    delivered: ["Book design", "Editorial system", "Interactive installation", "Sound & visuals"],
  },
};
