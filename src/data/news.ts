export type NewsCategory =
  | "Articles"
  | "Awards"
  | "Events"
  | "News"
  | "Onsite Stories";

export interface NewsItem {
  slug: string;
  title: string;
  category: NewsCategory;
  date: string;
  image: string;
  aspect: "square" | "portrait" | "landscape";
  body: string[];
}

export const NEWS_CATEGORIES: NewsCategory[] = [
  "Articles",
  "Awards",
  "Events",
  "News",
  "Onsite Stories",
];

export const NEWS_ITEMS: NewsItem[] = [
  {
    slug: "terracotta-ridge-retreat-architecture-award-winner",
    title: "Terracotta Ridge Retreat is a World Architecture Festival Winner",
    category: "Awards",
    date: "November 25, 2026",
    image: "/images/proj-desert-1.png",
    aspect: "square",
    body: [
      "We are honored to share that Terracotta Ridge Retreat has been selected as a category winner at the World Architecture Festival 2026, recognized by the international jury for its restrained material palette and climate-responsive spatial sequence.",
      "Built from compressed local earth and stone along an arid plateau ridge, the project minimizes embodied energy while framing dramatic shifts in twilight and desert silence.",
      "Our deepest thanks go to the local craftspeople, structural collaborators, and clients whose patience and trust shaped every threshold of the building.",
    ],
  },
  {
    slug: "kinetic-thresholds-annual-exhibition",
    title: "Kinetic Thresholds: Annual Studio Exhibition Opens",
    category: "Events",
    date: "October 12, 2026",
    image: "/images/gallery-events.png",
    aspect: "landscape",
    body: [
      "Our autumn exhibition gathers twelve physical basswood and concrete models exploring operable facades, seasonal voids, and passive thermal strategies across contemporary urban dwellings.",
      "Visitors are invited to inspect hand sketches, structural prototypes, and daylight studies produced inside the studio over the past five years.",
    ],
  },
  {
    slug: "stepped-courtyard-tower-tops-out",
    title: "Stepped Courtyard Tower Reaches Top Structural Slab",
    category: "Onsite Stories",
    date: "September 04, 2026",
    image: "/images/gallery-onsite.png",
    aspect: "landscape",
    body: [
      "Field engineers and studio architects gathered on site this week to review the final cantilevered slab formwork on the Stepped Courtyard Tower.",
      "Limestone cladding mockups are currently underway along the south elevation, verifying shadow depths and drip-edge profiles before full installation.",
    ],
  },
  {
    slug: "beyond-glass-towers-essay",
    title: "Beyond Glass Towers: Rethinking Adaptive Urban Envelopes",
    category: "Articles",
    date: "August 18, 2026",
    image: "/images/proj-office-1.png",
    aspect: "portrait",
    body: [
      "Across dense contemporary cities, sealed curtain walls remain a default reflex despite mounting thermal stress. This essay traces our decade of experiments with deep limestone louvers, rotating timber rooms, and recessed planted verandahs.",
    ],
  },
  {
    slug: "memar-award-atelier-residence-04",
    title: "Atelier Residence 04 Wins First Prize at Memar Award",
    category: "Awards",
    date: "July 29, 2026",
    image: "/images/proj-kinetic-1.png",
    aspect: "square",
    body: [
      "Atelier Residence 04 received First Prize in the Residential category for its thoughtful integration of operable cedar shading and quiet urban streetscape proportions.",
    ],
  },
  {
    slug: "material-archive-hand-sketches",
    title: "Inside the Archive: From Charcoal Sketch to Cast Form",
    category: "Articles",
    date: "June 15, 2026",
    image: "/images/gallery-design.png",
    aspect: "landscape",
    body: [
      "Before a single digital model is built, every project begins on translucent tracing paper alongside small physical massing studies cut in balsa wood and foam.",
    ],
  },
  {
    slug: "horizon-pavilion-summer-symposium",
    title: "Summer Symposium on Daylight & Civic Silence",
    category: "Events",
    date: "May 22, 2026",
    image: "/images/proj-kinetic-2.png",
    aspect: "square",
    body: [
      "Hosted beneath the oculus of the Horizon Pavilion Museum, architects, lighting designers, and historians convened to discuss how unamplified natural daylight defines public memory.",
    ],
  },
  {
    slug: "foundry-annex-concrete-pour",
    title: "Board-Formed Concrete Columns Unwrapped at Foundry Annex",
    category: "Onsite Stories",
    date: "April 10, 2026",
    image: "/images/gallery-onsite.png",
    aspect: "square",
    body: [
      "Removing the timber formwork revealed the delicate pine grain imprinted along the main studio mezzanine columns, setting a warm tactile foundation for the drafting floor.",
    ],
  },
  {
    slug: "civic-forum-competition-win",
    title: "Elyas Selected First in Civic Forum Competition",
    category: "News",
    date: "March 19, 2026",
    image: "/images/proj-museum-1.png",
    aspect: "square",
    body: [
      "The jury praised the proposal's generous shaded public reading court and restrained civic profile.",
    ],
  },
  {
    slug: "brass-helix-atelier-published",
    title: "Brass Helix Atelier Featured in Architectural Digest",
    category: "News",
    date: "February 08, 2026",
    image: "/images/gallery-events.png",
    aspect: "portrait",
    body: [
      "The sculptural brass spiral stair and raw concrete gallery shell have been highlighted among the year's most disciplined retail interiors.",
    ],
  },
  {
    slug: "cedar-terrace-brick-study",
    title: "Vaulted Masonry & Thermal Delay in Highland Villas",
    category: "Articles",
    date: "January 14, 2026",
    image: "/images/proj-brick-1.png",
    aspect: "square",
    body: [
      "Field temperature logs collected over four seasons demonstrate how double-shell terracotta vaults reduce summer cooling loads while creating poetic interior shadow patterns.",
    ],
  },
  {
    slug: "caspian-horizon-foundation-stage",
    title: "Cantilever Foundations Completed at Caspian Horizon House",
    category: "Onsite Stories",
    date: "December 05, 2025",
    image: "/images/proj-desert-1.png",
    aspect: "landscape",
    body: [
      "Elevated pile foundations designed for coastal humidity and shifting dune geometry are now complete, preparing for the primary white concrete horizontal plates.",
    ],
  },
];

export function getNewsBySlug(slug: string): NewsItem | undefined {
  return NEWS_ITEMS.find((n) => n.slug === slug);
}
