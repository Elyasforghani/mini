export type ProjectType =
  | "Civic & Public"
  | "Commercial"
  | "Competition"
  | "Industrial"
  | "Interior Design"
  | "Leisure and Sport"
  | "Multi-use Complexes"
  | "Museum"
  | "Office"
  | "Residential"
  | "Retail"
  | "Villa";

export type ProjectStatus =
  | "Completed"
  | "Concept"
  | "In Progress"
  | "Under Construction";

export type ProjectScale = "Large" | "Medium" | "Small";

export type AwardBadge = "WAF" | "MEMAR" | "A+";

export interface ProjectItem {
  slug: string;
  title: string;
  type: ProjectType;
  status: ProjectStatus;
  scale: ProjectScale;
  year: string;
  location: string;
  area: string;
  awards: string[];
  badge?: AwardBadge;
  primaryImage: string;
  secondaryImage: string;
  heroImage: string;
  gallery: string[];
  description: string[];
  credits: { role: string; name: string }[];
  videoLabel: string;
}

export const PROJECT_TYPES: ProjectType[] = [
  "Civic & Public",
  "Commercial",
  "Competition",
  "Industrial",
  "Interior Design",
  "Leisure and Sport",
  "Multi-use Complexes",
  "Museum",
  "Office",
  "Residential",
  "Retail",
  "Villa",
];

export const PROJECT_STATUSES: ProjectStatus[] = [
  "Completed",
  "Concept",
  "In Progress",
  "Under Construction",
];

export const PROJECT_SCALES: ProjectScale[] = ["Large", "Medium", "Small"];

export const PROJECTS: ProjectItem[] = [
  {
    slug: "kinetic-timber-house",
    title: "Kinetic Timber House",
    type: "Residential",
    status: "Completed",
    scale: "Medium",
    year: "2023",
    location: "Lisbon, Portugal",
    area: "1,400 m²",
    awards: [
      "World Architecture Festival — Winner (2024)",
      "European Architecture Prize — 1st Place (2023)",
      "Architizer A+ Award Finalist",
    ],
    badge: "WAF",
    primaryImage: "/images/proj-kinetic-1.png",
    secondaryImage: "/images/proj-kinetic-2.png",
    heroImage: "/images/proj-kinetic-1.png",
    gallery: [
      "/images/proj-kinetic-1.png",
      "/images/proj-kinetic-2.png",
      "/images/gallery-design.png",
      "/images/gallery-onsite.png",
      "/images/proj-office-1.png",
      "/images/gallery-events.png",
      "/images/proj-brick-1.png",
      "/images/proj-museum-1.png",
    ],
    description: [
      "Inspired by traditional dual-season courtyard homes, the residence reinterprets spatial adaptability through a kinetic architectural facade. Three cedar-lined volumes pivot outward by ninety degrees, transforming an introverted winter envelope into an open, terraced summer dwelling.",
      "The structural system balances heavy steel counterweights with silent mechanical turntables embedded within the slab edges. When closed, the building presents a serene, planar composition of pale architectural concrete and timber shutters; when open, deep cantilevered rooms invite light and air across four floors.",
      "Internally, a void cut through the center links living areas across a vertical promenade. Bridges suspended between front and back plates frame changing views of the courtyard skylight, turning daily climatic shifts into an architectural ritual.",
      "Conceived as a dialogue between domestic memory and contemporary precision, the house operates simultaneously as a shelter, a kinetic instrument, and a quiet urban sculpture.",
    ],
    credits: [
      { role: "Principal Architect", name: "Elyas" },
      { role: "Design Team", name: "S. Moradi, N. Karimi, A. Razavi" },
      { role: "Structure", name: "Sazeh Paydar Consulting" },
      { role: "Mechanical", name: "Arka Systems Studio" },
      { role: "Photography", name: "Studio Archive" },
    ],
    videoLabel: "Kinetic Rotation Sequence",
  },
  {
    slug: "terracotta-ridge-retreat",
    title: "Terracotta Ridge Retreat",
    type: "Leisure and Sport",
    status: "Completed",
    scale: "Small",
    year: "2024",
    location: "Alentejo, Portugal",
    area: "420 m²",
    awards: ["World Architecture Festival — Winner (2026)"],
    badge: "WAF",
    primaryImage: "/images/proj-desert-1.png",
    secondaryImage: "/images/proj-brick-1.png",
    heroImage: "/images/proj-desert-1.png",
    gallery: [
      "/images/proj-desert-1.png",
      "/images/proj-brick-1.png",
      "/images/gallery-onsite.png",
      "/images/gallery-design.png",
      "/images/proj-kinetic-2.png",
      "/images/gallery-events.png",
    ],
    description: [
      "Embedded gently along a basalt ridge on the edge of the arid plateau, Terracotta Ridge Retreat is shaped from compressed earth excavated directly from its footprint. The architecture recedes into the horizon by day and emits a quiet, amber lantern glow at dusk.",
      "Thick thermal walls temper dramatic desert temperature swings without relying on intensive mechanical systems. Narrow recessed apertures frame distant dunes while shielding interior lounges from harsh midday glare.",
      "A shallow stepped courtyard links guest suites along a shaded cloister where wind catchers draw cool night air across stone benches and a slender reflecting basin.",
    ],
    credits: [
      { role: "Principal Architect", name: "Elyas" },
      { role: "Design Lead", name: "M. Farhadi" },
      { role: "Landscape", name: "Arid Ecology Group" },
      { role: "Photography", name: "Studio Archive" },
    ],
    videoLabel: "Dusk Light Study",
  },
  {
    slug: "cedar-terrace-villa",
    title: "Cedar Terrace Villa",
    type: "Villa",
    status: "Completed",
    scale: "Medium",
    year: "2023",
    location: "Valencia, Spain",
    area: "860 m²",
    awards: ["Memar Award — 2nd Prize (2023)"],
    badge: "MEMAR",
    primaryImage: "/images/proj-brick-1.png",
    secondaryImage: "/images/proj-kinetic-2.png",
    heroImage: "/images/proj-brick-1.png",
    gallery: [
      "/images/proj-brick-1.png",
      "/images/proj-kinetic-2.png",
      "/images/gallery-onsite.png",
      "/images/proj-desert-1.png",
      "/images/gallery-design.png",
      "/images/proj-museum-1.png",
    ],
    description: [
      "Composed of intersecting vaulted brick shells, Cedar Terrace Villa reclaims the tactile grammar of Iranian masonry within a crisp modernist silhouette. Every vault rotates slightly to capture mountain breezes and orchestrate sharp geometric shadows across the facade.",
      "Below, an arched gallery passage leads directly from the entry garden to a still reflecting pool, dissolving the threshold between interior shelter and highland landscape.",
      "Local terracotta bricks laid in custom dry-joint patterns age gracefully alongside raw limestone floors and oiled cedar joinery.",
    ],
    credits: [
      { role: "Principal Architect", name: "Elyas" },
      { role: "Project Architect", name: "P. Hosseini" },
      { role: "Masonry Lead", name: "Kerman Craft Collective" },
    ],
    videoLabel: "Vault & Shadow Walkthrough",
  },
  {
    slug: "horizon-pavilion-museum",
    title: "Horizon Pavilion Museum",
    type: "Museum",
    status: "Completed",
    scale: "Large",
    year: "2022",
    location: "Porto, Portugal",
    area: "4,800 m²",
    awards: ["Architizer A+ Award — Jury Winner (2023)"],
    badge: "A+",
    primaryImage: "/images/proj-museum-1.png",
    secondaryImage: "/images/gallery-events.png",
    heroImage: "/images/proj-museum-1.png",
    gallery: [
      "/images/proj-museum-1.png",
      "/images/gallery-events.png",
      "/images/proj-office-1.png",
      "/images/proj-kinetic-2.png",
      "/images/gallery-design.png",
      "/images/gallery-onsite.png",
    ],
    description: [
      "A single hovering plane of white architectural concrete defines the Horizon Pavilion Museum, sheltering a public limestone plaza while framing long views of the surrounding garden.",
      "Inside, the sequence transitions from bright civic foyer to serene subterranean galleries illuminated solely by a circular oculus skylight. As the sun arcs overhead, a crisp disc of light migrates silently across the raw board-formed concrete walls.",
      "Exhibition plinths and acoustic baffles are seamlessly cast into the primary geometry, keeping focus entirely on sculpture, light, and spatial silence.",
    ],
    credits: [
      { role: "Principal Architect", name: "Elyas" },
      { role: "Exhibition Design", name: "Elyas Research Lab" },
      { role: "Lighting", name: "Lumen Craft" },
    ],
    videoLabel: "Oculus Daylight Study",
  },
  {
    slug: "verandah-office-hub",
    title: "Verandah Office Hub",
    type: "Office",
    status: "Completed",
    scale: "Large",
    year: "2023",
    location: "Zurich, Switzerland",
    area: "6,200 m²",
    awards: ["Memar Award — Honorable Mention (2023)"],
    badge: "MEMAR",
    primaryImage: "/images/proj-office-1.png",
    secondaryImage: "/images/gallery-design.png",
    heroImage: "/images/proj-office-1.png",
    gallery: [
      "/images/proj-office-1.png",
      "/images/gallery-design.png",
      "/images/gallery-onsite.png",
      "/images/proj-kinetic-2.png",
      "/images/proj-kinetic-1.png",
      "/images/gallery-events.png",
    ],
    description: [
      "Designed as an antidote to sealed glass office towers, Verandah Office Hub wraps flexible studio floorplates in perforated limestone louvers and deeply recessed planted terraces.",
      "Every department enjoys direct visual access to outdoor greenery and operable shading fins that adapt to seasonal solar angles. Exposed concrete beams and pale oak drafting tables reinforce a calm, workshop-like culture.",
      "The ground level lifts open into a shared café courtyard and exhibition hall, inviting creative exchange between tenants and the surrounding neighborhood.",
    ],
    credits: [
      { role: "Principal Architect", name: "Elyas" },
      { role: "Project Architect", name: "R. Najafi" },
      { role: "Sustainability", name: "BioClim Lab" },
    ],
    videoLabel: "Studio Interior Film",
  },
  {
    slug: "stepped-courtyard-tower",
    title: "Stepped Courtyard Tower",
    type: "Multi-use Complexes",
    status: "Under Construction",
    scale: "Large",
    year: "2025",
    location: "Seville, Spain",
    area: "14,500 m²",
    awards: ["WAF Shortlisted — Future Projects"],
    badge: "WAF",
    primaryImage: "/images/proj-office-1.png",
    secondaryImage: "/images/proj-kinetic-1.png",
    heroImage: "/images/proj-office-1.png",
    gallery: [
      "/images/proj-office-1.png",
      "/images/gallery-onsite.png",
      "/images/proj-kinetic-1.png",
      "/images/proj-museum-1.png",
      "/images/gallery-events.png",
      "/images/gallery-design.png",
    ],
    description: [
      "Breaking away from monolithic vertical extrusion, the Stepped Courtyard Tower fragments its massing into interlocking pale-stone residential terraces stacked around shared sky gardens.",
      "Commercial retail occupies the permeable plinth, while mid-rise apartments each gain a private planted verandah shaded by cantilevered stone slabs above.",
    ],
    credits: [
      { role: "Principal Architect", name: "Elyas" },
      { role: "Design Team", name: "H. Kiani, S. Shirazi, L. Tavakoli" },
    ],
    videoLabel: "Massing & Terraces Animation",
  },
  {
    slug: "brass-helix-atelier",
    title: "Brass Helix Atelier",
    type: "Retail",
    status: "Completed",
    scale: "Small",
    year: "2024",
    location: "Milan, Italy",
    area: "340 m²",
    awards: ["Architizer A+ Finalist — Retail"],
    badge: "A+",
    primaryImage: "/images/gallery-events.png",
    secondaryImage: "/images/proj-kinetic-2.png",
    heroImage: "/images/gallery-events.png",
    gallery: [
      "/images/gallery-events.png",
      "/images/proj-kinetic-2.png",
      "/images/gallery-design.png",
      "/images/proj-museum-1.png",
      "/images/proj-office-1.png",
      "/images/proj-brick-1.png",
    ],
    description: [
      "A single continuous ribbon of brushed brass anchors this intimate retail gallery, curving upward through a monolithic cast-concrete shell to link street-level displays with a private salon above.",
      "Carefully calibrated diffused wall-washing highlights raw concrete textures alongside restrained sculptural display plinths.",
    ],
    credits: [
      { role: "Principal Architect", name: "Elyas" },
      { role: "Interior Lead", name: "D. Bahrami" },
    ],
    videoLabel: "Staircase Detail Study",
  },
  {
    slug: "caspian-horizon-house",
    title: "Caspian Horizon House",
    type: "Villa",
    status: "In Progress",
    scale: "Medium",
    year: "2025",
    location: "Comporta, Portugal",
    area: "780 m²",
    awards: [],
    primaryImage: "/images/proj-kinetic-2.png",
    secondaryImage: "/images/proj-desert-1.png",
    heroImage: "/images/proj-kinetic-2.png",
    gallery: [
      "/images/proj-kinetic-2.png",
      "/images/proj-museum-1.png",
      "/images/gallery-design.png",
      "/images/proj-brick-1.png",
      "/images/gallery-onsite.png",
      "/images/proj-desert-1.png",
    ],
    description: [
      "Poised gently above coastal dunes, two crisp cantilevered concrete frames elevate the primary living suite to capture uninterrupted views of the misty sea horizon.",
      "Operable cedar screens shelter the deep seaward terrace from salt winds while framing shifting reflections along the infinity edge below.",
    ],
    credits: [
      { role: "Principal Architect", name: "Elyas" },
      { role: "Project Lead", name: "E. Mansouri" },
    ],
    videoLabel: "Coastal Site Study",
  },
  {
    slug: "civic-forum-pavilion",
    title: "Civic Forum Pavilion",
    type: "Civic & Public",
    status: "Concept",
    scale: "Large",
    year: "2026",
    location: "Vienna, Austria",
    area: "9,100 m²",
    awards: ["Competition — 1st Prize"],
    badge: "WAF",
    primaryImage: "/images/proj-museum-1.png",
    secondaryImage: "/images/gallery-design.png",
    heroImage: "/images/proj-museum-1.png",
    gallery: [
      "/images/proj-museum-1.png",
      "/images/gallery-events.png",
      "/images/gallery-design.png",
      "/images/proj-office-1.png",
      "/images/proj-kinetic-2.png",
      "/images/gallery-onsite.png",
    ],
    description: [
      "Winning entry for a new municipal cultural forum organized around an expansive public reading court covered by slender daylight-filtering concrete ribs.",
      "The civic plaza slopes gently underground into an auditorium, exhibition hall, and archive linked seamlessly by stepped timber amphitheaters.",
    ],
    credits: [
      { role: "Principal Architect", name: "Elyas" },
      { role: "Competition Team", name: "Elyas Studio Collective" },
    ],
    videoLabel: "Competition Film",
  },
  {
    slug: "monolith-gallery-interior",
    title: "Monolith Gallery Interior",
    type: "Interior Design",
    status: "Completed",
    scale: "Small",
    year: "2022",
    location: "Dubai, UAE",
    area: "510 m²",
    awards: [],
    primaryImage: "/images/proj-kinetic-2.png",
    secondaryImage: "/images/gallery-events.png",
    heroImage: "/images/proj-kinetic-2.png",
    gallery: [
      "/images/proj-kinetic-2.png",
      "/images/gallery-events.png",
      "/images/proj-museum-1.png",
      "/images/proj-office-1.png",
      "/images/gallery-design.png",
      "/images/proj-kinetic-1.png",
    ],
    description: [
      "Carved from a double-height warehouse shell, Monolith Gallery introduces warm honed travertine slabs, custom recessed skylights, and serene acoustic plaster surfaces to create a meditative viewing sanctuary.",
    ],
    credits: [
      { role: "Principal Architect", name: "Elyas" },
      { role: "Interior Architect", name: "N. Karimi" },
    ],
    videoLabel: "Interior Light Walkthrough",
  },
  {
    slug: "foundry-studio-annex",
    title: "Foundry Studio Annex",
    type: "Industrial",
    status: "Under Construction",
    scale: "Medium",
    year: "2025",
    location: "Kyoto, Japan",
    area: "2,400 m²",
    awards: [],
    primaryImage: "/images/gallery-onsite.png",
    secondaryImage: "/images/proj-office-1.png",
    heroImage: "/images/gallery-onsite.png",
    gallery: [
      "/images/gallery-onsite.png",
      "/images/proj-office-1.png",
      "/images/proj-brick-1.png",
      "/images/gallery-design.png",
      "/images/gallery-events.png",
      "/images/proj-kinetic-1.png",
    ],
    description: [
      "Adaptive transformation of a concrete fabrication workshop into a serene prototyping annex housing model-making bays, research libraries, and north-lit drafting mezzanines.",
    ],
    credits: [
      { role: "Principal Architect", name: "Elyas" },
      { role: "Structural Engineer", name: "Sazeh Paydar" },
    ],
    videoLabel: "Construction Progress Reel",
  },
  {
    slug: "north-arc-commercial",
    title: "North Arc Commercial",
    type: "Commercial",
    status: "Concept",
    scale: "Large",
    year: "2026",
    location: "Barcelona, Spain",
    area: "8,900 m²",
    awards: [],
    primaryImage: "/images/proj-brick-1.png",
    secondaryImage: "/images/proj-office-1.png",
    heroImage: "/images/proj-brick-1.png",
    gallery: [
      "/images/proj-brick-1.png",
      "/images/proj-office-1.png",
      "/images/gallery-design.png",
      "/images/proj-desert-1.png",
      "/images/gallery-events.png",
      "/images/proj-museum-1.png",
    ],
    description: [
      "A rhythmic sequence of masonry colonnades wraps a shaded pedestrian arcade, offering commercial studios and ground-floor galleries natural cross-ventilation and timeless urban presence.",
    ],
    credits: [
      { role: "Principal Architect", name: "Elyas" },
      { role: "Design Team", name: "A. Razavi, F. Sadeghi" },
    ],
    videoLabel: "Concept Sequence",
  },
  {
    slug: "atelier-residence-04",
    title: "Atelier Residence 04",
    type: "Residential",
    status: "Completed",
    scale: "Medium",
    year: "2024",
    location: "Madrid, Spain",
    area: "1,120 m²",
    awards: ["Memar Award — 1st Prize (2024)"],
    badge: "MEMAR",
    primaryImage: "/images/proj-kinetic-1.png",
    secondaryImage: "/images/proj-desert-1.png",
    heroImage: "/images/proj-kinetic-1.png",
    gallery: [
      "/images/proj-kinetic-1.png",
      "/images/proj-desert-1.png",
      "/images/proj-kinetic-2.png",
      "/images/proj-office-1.png",
      "/images/gallery-design.png",
      "/images/gallery-events.png",
    ],
    description: [
      "A quiet urban apartment block where rotating timber screens soften the transition between private living rooms and the tree-lined street below.",
    ],
    credits: [
      { role: "Principal Architect", name: "Elyas" },
      { role: "Project Architect", name: "S. Moradi" },
    ],
    videoLabel: "Facade Movement Study",
  },
  {
    slug: "echoes-competition-entry",
    title: "Echoes Cultural Center",
    type: "Competition",
    status: "Concept",
    scale: "Large",
    year: "2025",
    location: "Muscat, Oman",
    area: "7,300 m²",
    awards: [],
    primaryImage: "/images/gallery-events.png",
    secondaryImage: "/images/proj-museum-1.png",
    heroImage: "/images/gallery-events.png",
    gallery: [
      "/images/gallery-events.png",
      "/images/proj-museum-1.png",
      "/images/gallery-design.png",
      "/images/proj-desert-1.png",
      "/images/proj-brick-1.png",
      "/images/proj-kinetic-2.png",
    ],
    description: [
      "Shortlisted international competition proposal organized as a constellation of shaded stone exhibition pavilions connected by sunken garden corridors.",
    ],
    credits: [
      { role: "Principal Architect", name: "Elyas" },
      { role: "Competition Team", name: "Elyas International" },
    ],
    videoLabel: "Exhibition Proposal Reel",
  },
];

export function getProjectBySlug(slug: string): ProjectItem | undefined {
  return PROJECTS.find((p) => p.slug === slug);
}
