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
  "Elyas is an architectural practice founded in 2004, dedicated to exploring the dialogue between regional climatic intelligence, structural clarity, and contemporary spatial expression.",
  "Over two decades of built and speculative work, the studio has investigated how ordinary buildings—houses, workplaces, museums, and public courtyards—can respond actively to shifting seasons, light, and cultural memory.",
  "Rather than pursuing a fixed formal signature, each project begins from close observation of its terrain, craft traditions, and social rhythm. Physical models, hand drawings, and full-scale material mockups remain central to our studio workflow.",
  "With an interdisciplinary team of architects, researchers, and engineers, Elyas delivers projects across Iran, the Middle East, and international competitions.",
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
  { label: "Location", value: "Tehran / Dubai" },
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
    name: "Amina Rahimi",
    role: "Senior Architect",
    department: "Design Studio",
  },
  {
    name: "Amirhossein Kiani",
    role: "Project Architect",
    department: "Construction",
  },
  { name: "Bahar Sadeghi", role: "Interior Lead", department: "Interiors" },
  {
    name: "Behzad Mansouri",
    role: "Design Director",
    department: "Leadership",
  },
  { name: "Darya Bahrami", role: "Architect", department: "Concept Lab" },
  { name: "Ehsan Farhadi", role: "BIM Coordinator", department: "Technical" },
  { name: "Fatemeh Karimi", role: "Architect", department: "Residential" },
  { name: "Hamed Najafi", role: "Facade Engineer", department: "Research" },
  { name: "Kianoush Azizi", role: "Model Maker", department: "Workshop" },
  { name: "Leila Tavakoli", role: "Architect", department: "Competitions" },
  { name: "Mahsa Hosseini", role: "Landscape Lead", department: "Ecology" },
  {
    name: "Mehdi Razavi",
    role: "Senior Architect",
    department: "Public Projects",
  },
  { name: "Mina Shirazi", role: "Junior Architect", department: "Interiors" },
  { name: "Nima Moradi", role: "Structural Liaison", department: "Technical" },
  { name: "Parisa Alavi", role: "Archivist", department: "Publications" },
  { name: "Pouya Sharifi", role: "Visualizer", department: "Media" },
  {
    name: "Roya Jafari",
    role: "Operations Manager",
    department: "Administration",
  },
  {
    name: "Saeed Mohammadi",
    role: "Site Architect",
    department: "Supervision",
  },
  { name: "Sara Naderi", role: "Architect", department: "Cultural" },
  { name: "Shayan Ghasemi", role: "Computational Design", department: "R&D" },
  { name: "Sina Ebrahimi", role: "Architect", department: "Hospitality" },
  { name: "Tara Yousefi", role: "Interior Architect", department: "Interiors" },
  { name: "Yasamin Zarei", role: "Communications", department: "Press" },
  { name: "Zahra Rostami", role: "Project Architect", department: "Villa" },
];

export const PAST_COLLABORATORS: string[] = [
  "Abbas Fathi",
  "Aida Kazemi",
  "Ali Akbarpour",
  "Ali Darvishi",
  "Alireza Salehi",
  "Anahita Mirzaei",
  "Arash Tehrani",
  "Arezoo Soltani",
  "Arman Heydari",
  "Asal Rahmati",
  "Ava Mousavi",
  "Babak Niknam",
  "Bahman Eskandari",
  "Baran Khorasani",
  "Cyrus Farrokh",
  "Delaram Shafiei",
  "Donya Ahmadi",
  "Elham Pourali",
  "Erfan Jalali",
  "Farhad Ghaffari",
  "Fariba Danesh",
  "Farzad Nouri",
  "Ghazal Maleki",
  "Golnaz Razi",
  "Hamidreza Bayat",
  "Hanieh Lotfi",
  "Hasti Jamshidi",
  "Hossein Taji",
  "Iman Khorrami",
  "Kaveh Bakhtiari",
  "Kimia Saberi",
  "Ladan Abbasi",
  "Mahan Derakhshan",
  "Mani Shafiee",
  "Maryam Haddadi",
  "Milad Rahimi",
  "Mojtaba Valizadeh",
  "Mona Hashemi",
  "Narges Eskandari",
  "Navid Zamani",
  "Negar Shams",
  "Niloofar Kazemi",
  "Omid Kamali",
  "Pantea Farokhi",
  "Parsa Golestani",
  "Pedram Roshan",
  "Pegah Miri",
  "Ramin Khoshroo",
  "Reza Amiri",
  "Sahar Behbahani",
  "Samaneh Taheri",
  "Sanaz Bagheri",
  "Sepehr Moradi",
  "Setareh Afshar",
  "Shahrzad Rad",
  "Soroush Hakimi",
  "Tina Parsa",
  "Vahid Gholami",
];
