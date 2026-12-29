export interface GalleryTile {
  id: string;
  label: string;
  caption: string;
  image: string;
  spanClass: string;
}

export interface DailyStory {
  id: string;
  title: string;
  date: string;
  image: string;
  note: string;
}

export interface TeamMember {
  name: string;
  role: string;
  department: string;
  portrait?: string;
}

export const STUDIO_BIO: string[] = [
  "Elyas is an independent architectural practice founded in 2018, dedicated to exploring the dialogue between regional climatic intelligence, structural clarity, and contemporary spatial expression.",
  "Across built and speculative work, the studio investigates how everyday buildings—houses, workplaces, museums, and public courtyards—can respond actively to shifting seasons, light, and cultural memory.",
  "Rather than pursuing a fixed formal signature, each project begins from close observation of its terrain, craft traditions, and social rhythm. Physical models, hand drawings, and full-scale material mockups remain central to our studio workflow.",
  "With an interdisciplinary team of architects, researchers, and engineers, Elyas delivers projects across Europe, the Middle East, and international competitions.",
];

export const FOUNDER = {
  name: "Elyas",
  role: "Founder & Principal Architect",
  portrait: "/images/founder-portrait.png",
  bio: "Founded Elyas Studio to explore contemporary spatial clarity, kinetic envelopes, and human-centered minimalism. His work bridges regional craft traditions with crisp structural geometry and adaptive daylight.",
  socials: [
    { label: "Instagram", href: "https://instagram.com" },
    { label: "Linkedin", href: "https://linkedin.com" },
    { label: "Youtube", href: "https://youtube.com" },
  ],
};

export const ELYAS_INFO: { label: string; value: string }[] = [
  { label: "Practice", value: "Elyas Studio" },
  { label: "Role", value: "Founder & Principal Architect" },
  { label: "Location", value: "Lisbon / Global" },
  { label: "Email", value: "info@elyas.studio" },
  {
    label: "Specialties",
    value: "Architecture, Interior Design, Spatial Research",
  },
];

export const NEXT_GALLERY: GalleryTile[] = [
  {
    id: "office",
    label: "Office",
    caption: "Main drafting floor & physical scale model archive.",
    image: "/images/proj-kinetic-2.png",
    spanClass: "md:row-span-2",
  },
  {
    id: "design",
    label: "Design",
    caption: "Early tracing-paper sketches and timber massing studies.",
    image: "/images/gallery-design.png",
    spanClass: "",
  },
  {
    id: "team",
    label: "Team",
    caption: "Studio gathering on the outdoor brick steps.",
    image: "/images/studio-team-steps.png",
    spanClass: "",
  },
  {
    id: "events",
    label: "Events",
    caption: "Annual architectural exhibition & model symposium.",
    image: "/images/gallery-events.png",
    spanClass: "",
  },
  {
    id: "project",
    label: "Project",
    caption: "Kinetic courtyard elevation in overcast daylight.",
    image: "/images/proj-kinetic-1.png",
    spanClass: "md:col-span-2",
  },
  {
    id: "onsite",
    label: "On-site",
    caption: "Structural formwork inspection and daylight checks.",
    image: "/images/gallery-onsite.png",
    spanClass: "",
  },
];

export const DAILY_STORIES: DailyStory[] = [
  {
    id: "s1",
    title: "11^5",
    date: "May 2, 2026",
    image: "/images/gallery-events.png",
    note: "Opening night of our eleventh seasonal studio retrospective.",
  },
  {
    id: "s2",
    title: "Site Visit",
    date: "April 27, 2026",
    image: "/images/gallery-onsite.png",
    note: "Inspecting cantilevered concrete pours on the north tower.",
  },
  {
    id: "s3",
    title: "Daily",
    date: "April 25, 2026",
    image: "/images/proj-kinetic-2.png",
    note: "Quiet afternoon light across the model-making tables.",
  },
  {
    id: "s4",
    title: "Meeting",
    date: "March 16, 2026",
    image: "/images/gallery-design.png",
    note: "Concept pin-up reviewing brick vault mockups and daylight logs.",
  },
  {
    id: "s5",
    title: "Event",
    date: "February 25, 2026",
    image: "/images/proj-museum-1.png",
    note: "Symposium on daylight geometry beneath the gallery oculus.",
  },
];

export const TEAM_MEMBERS: TeamMember[] = [
  {
    name: "Adrian Silva",
    role: "Senior Architect",
    department: "Design Studio",
  },
  {
    name: "Beatriz Costa",
    role: "Project Architect",
    department: "Construction",
  },
  { name: "Caleb Bennett", role: "Interior Lead", department: "Interiors" },
  { name: "Clara Mendes", role: "Design Director", department: "Leadership" },
  { name: "Daniel Ortiz", role: "Architect", department: "Concept Lab" },
  { name: "Elena Novak", role: "BIM Coordinator", department: "Technical" },
  { name: "Felix Weber", role: "Architect", department: "Residential" },
  { name: "Hannah Lind", role: "Facade Engineer", department: "Research" },
  { name: "Hugo Ferreira", role: "Model Maker", department: "Workshop" },
  { name: "Ines Duarte", role: "Architect", department: "Competitions" },
  { name: "Julian Park", role: "Landscape Lead", department: "Ecology" },
  {
    name: "Klara Bauer",
    role: "Senior Architect",
    department: "Public Projects",
  },
  { name: "Lucas Almeida", role: "Junior Architect", department: "Interiors" },
  { name: "Marta Rocha", role: "Structural Liaison", department: "Technical" },
  { name: "Nora Haddad", role: "Archivist", department: "Publications" },
  { name: "Omar Farooq", role: "Visualizer", department: "Media" },
  {
    name: "Paula Gomez",
    role: "Operations Manager",
    department: "Administration",
  },
  { name: "Rafael Nunes", role: "Site Architect", department: "Supervision" },
  { name: "Sara Keller", role: "Architect", department: "Cultural" },
  { name: "Tarek Mansour", role: "Computational Design", department: "R&D" },
  { name: "Tomas Reis", role: "Architect", department: "Hospitality" },
  { name: "Vera Martins", role: "Interior Architect", department: "Interiors" },
  { name: "Yara Khoury", role: "Communications", department: "Press" },
  { name: "Zoe Laurent", role: "Project Architect", department: "Villa" },
];

export const PAST_COLLABORATORS: string[] = [
  "Adam Brooks",
  "Aline Ferreira",
  "Andrea Conti",
  "Anna Kowalska",
  "Arthur Dias",
  "Camila Vega",
  "Carlos Lima",
  "Celine Moreau",
  "David Santos",
  "Diego Navarro",
  "Eva Richter",
  "Gabriel Sousa",
  "Helena Castro",
  "Isaac Cohen",
  "Joao Ribeiro",
  "Julia Meyer",
  "Karim Nassar",
  "Laura Schmid",
  "Leo Bernard",
  "Liam O'Connor",
  "Lina Berg",
  "Marco Rossi",
  "Maria Lopes",
  "Mateo Ruiz",
  "Maya Patel",
  "Miguel Pires",
  "Miriam Weiss",
  "Nadia Benali",
  "Nico Hartmann",
  "Noah Fischer",
  "Olivia Grant",
  "Pedro Oliveira",
  "Rami Darwish",
  "Rita Carvalho",
  "Samira Khalil",
  "Sofia Azevedo",
  "Tiago Moreira",
  "Viktor Holm",
];
