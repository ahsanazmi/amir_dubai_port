/* ============================================================
   EDIT EVERYTHING HERE — all portfolio content lives in this file.
   Leave a field "" to show its placeholder.
   ============================================================ */
import type { Category, Experience, Photo, Project, Site, SkillGroup, Social } from "./types";

export const SITE: Site = {
  name: "Mohd Amir",
  nameArabic: "محمد عامر",
  roles: ["Multimedia Producer", "Film Director", "Content Creator"],
  tagline: "I create stories through visuals, words and experiences.",
  intro:
    "From conceptualising stories and writing scripts to directing films, managing productions and creating digital content, I work across the creative process to transform ideas into meaningful visual experiences.",
  availability: "Open to opportunities in Dubai, the UAE & across the GCC",
  email: "azmiamir742@gmail.com",
  phone: "+91-8445278818",
  whatsapp: "918445278818",
  portrait: "images/portrait.jpg",
};

export const SOCIAL: Social[] = [
  { label: "LinkedIn", url: "https://www.linkedin.com/in/mohd-amiramu" },
  { label: "Instagram", url: "https://www.instagram.com/shk_aamir07" },
  { label: "YouTube", url: "" },
];

export const CATEGORIES: Category[] = [
  { id: "all", label: "All Work" },
  { id: "films", label: "Films & Documentaries" },
  { id: "clarminds", label: "ClarMinds" },
  { id: "commercial", label: "Commercial & Advertising" },
];

export const PROJECTS: Project[] = [
  // ---- Films & Documentaries
  { cat: "films", feature: true, kind: "Short Film", title: "", year: "2024",
    role: "Writer & Director", org: "Film Production Month, Dept. of Mass Communication, AMU",
    description: "A short film written and directed for the department's annual production initiative.",
    work: ["Wrote the screenplay", "Directed from script development to final edit", "Managed cast, crew and production timelines"],
    image: "", video: "https://youtu.be/zwZ1Vsp1mjg" },
  { cat: "films", kind: "Short Film", title: "", year: "2023",
    role: "Assistant Director", org: "Film Production Month, Dept. of Mass Communication, AMU",
    description: "",
    work: ["Supported production planning and scheduling", "Coordinated on-set activities", "Supervised crew operations, shot continuity and time management"],
    image: "", video: "https://youtu.be/8dYlF4itNHo" },
  { cat: "films", kind: "Documentary Film", title: "", year: "", role: "Director", org: "", description: "", work: [], image: "", video: "https://youtu.be/pLYXD1VnccQ" },
  { cat: "films", kind: "Social Awareness Film", title: "", year: "", role: "Director", org: "", description: "", work: [], image: "", video: "https://youtu.be/gvXY0iJr8Kg" },
  { cat: "films", kind: "Interview-Based Documentary", title: "", year: "", role: "Director", org: "", description: "", work: [], image: "", video: "https://youtu.be/u_u_BAowLn4" },
  { cat: "films", kind: "Creative Film Project", title: "", year: "", role: "Director", org: "", description: "", work: [], image: "", video: "https://youtu.be/WjbIIFeaACE" },
  // ---- ClarMinds
  { cat: "clarminds", feature: true, kind: "Mental Health Awareness Films", title: "", year: "2025–",
    role: "Producer & Director", org: "ClarMinds",
    description: "Awareness-based films on mental health, produced for ClarMinds' digital platforms.",
    work: ["Developed creative concepts and scripts", "Managed pre-production and production planning", "Coordinated shoots, camera, lighting and studio operations", "Supervised post-production and final delivery"],
    image: "", video: "https://youtu.be/5UnUTKMYYe0" },
  { cat: "clarminds", kind: "Documentary Projects", title: "", year: "2025–", role: "Director", org: "ClarMinds", description: "", work: ["Directed documentaries for ClarMinds"], image: "images/directing-actors.jpg", video: "" },
  { cat: "clarminds", kind: "Interview-Based Content", title: "", year: "2025–", role: "Producer & Director", org: "ClarMinds", description: "", work: [], image: "images/reviewing-take.jpg", video: "" },
  { cat: "clarminds", kind: "Educational Video Series", title: "", year: "2025–", role: "Producer", org: "ClarMinds", description: "", work: [], image: "images/script-reading.jpg", video: "" },
  { cat: "clarminds", kind: "Social Awareness Campaigns", title: "", year: "2025–", role: "Producer", org: "ClarMinds", description: "", work: [], image: "images/workshop.jpg", video: "" },
  // ---- Commercial & Advertising (TechsBeta)
  { cat: "commercial", kind: "Advertising Videos", title: "", year: "2025–",
    role: "Scriptwriter & Content Creator", org: "TechsBeta", description: "",
    work: ["Wrote advertising scripts", "Developed promotional concepts", "Collaborated with designers, editors and marketing teams"],
    image: "images/event-camera.jpg", video: "" },
  { cat: "commercial", kind: "Promotional Reels", title: "", year: "2025–", role: "Content Creator", org: "TechsBeta", description: "", work: [], image: "images/camera-setup.jpg", video: "" },
  { cat: "commercial", kind: "Campaign Creatives", title: "", year: "2025–",
    role: "Writer", org: "TechsBeta", description: "",
    work: ["Wrote social media captions and ad copies", "Planned content aligned with brand identity"], image: "images/behind-camera.jpg", video: "" },
  { cat: "commercial", kind: "Commercial Storytelling", title: "", year: "2025–", role: "Content Creator & Writer", org: "TechsBeta", description: "", work: [], image: "images/on-location.jpg", video: "" },
];

export const EXPERIENCE: Experience[] = [
  { org: "ClarMinds", title: "Producer, Director & Production Head", when: "Sep 2025 —", now: true,
    points: ["Plan, write and create multimedia content for YouTube, Facebook, Instagram, X, LinkedIn and websites", "Manage end-to-end production workflows", "Handle pre-production, scripting, shoot coordination, camera, lighting and studio operations", "Oversee post-production and platform-specific publishing", "Coordinate creative, marketing and technical teams", "Direct short films and documentaries"] },
  { org: "TechsBeta", title: "Producer & Content Creator", when: "Sep 2025 —", now: true,
    points: ["Write scripts, ad copies, captions and digital advertising content", "Develop creative concepts and content strategies", "Create content aligned with brand identity and audience engagement", "Collaborate with designers, editors and marketing teams"] },
  { org: "SEEKH Foundation", title: "Communications & PR Associate", when: "Aug 2024 — Aug 2025",
    points: ["Managed communication and PR activities", "Created content and managed social media", "Maintained relationships with media representatives, partners and donors", "Prepared press releases, reports, event updates and outreach materials", "Supported organisational communication strategies"] },
  { org: "Dept. of Mass Communication, AMU", title: "Director — Film Production Month", when: "2024",
    points: ["Wrote and directed a short film", "Led creative execution from script development to final edit", "Managed cast, crew and production timelines"] },
  { org: "Sir Syed Day Celebration", title: "Program Assistant Director", when: "2023",
    points: ["Assisted in planning and executing a large-scale institutional event", "Coordinated audio-visual operations", "Managed live and recorded segments"] },
  { org: "Dept. of Mass Communication, AMU", title: "Assistant Director — Film Production Month", when: "2023",
    points: ["Supported production planning and scheduling", "Coordinated on-set activities", "Supervised crew operations, shot continuity and time management"] },
];

export const SKILLS: SkillGroup[] = [
  { name: "Film & Multimedia Production", icon: "film", items: ["Multimedia Production", "Film Direction", "Documentary Filmmaking", "Creative Direction", "Camera & Lighting", "Studio Operations", "Post-Production Coordination"] },
  { name: "Writing & Storytelling", icon: "pen", items: ["Scriptwriting", "Content Development", "Creative Storytelling", "Advertising Copywriting", "Social Media Content"] },
  { name: "Digital Marketing & Communications", icon: "signal", items: ["Social Media Management", "Digital Marketing Content", "Public Relations", "Brand Communication", "Campaign Development"] },
  { name: "Digital Art", icon: "cube", items: ["3D Modelling", "Texturing", "Lighting", "Shading", "Rendering", "Material Creation"] },
  { name: "Software", icon: "stack", items: ["Adobe Premiere Pro", "Adobe Photoshop", "Canva", "Microsoft Office"] },
  { name: "AI & Emerging Technologies", icon: "spark", items: ["Prompt Writing", "Human Feedback & Content Evaluation", "AI-Assisted Content Workflows", "Content Annotation and Review"] },
];

export const EDUCATION = [
  { years: "2022 – 2024", degree: "M.A. in Mass Communication", school: "Aligarh Muslim University" },
  { years: "2019 – 2022", degree: "Bachelor of Social Work", school: "Aligarh Muslim University" },
];

export const GALLERY: Photo[] = [
  { src: "images/directing-actors.jpg", caption: "Walking two actors through a scene" },
  { src: "images/behind-camera.jpg", caption: "Framing the shot on location" },
  { src: "images/event-camera.jpg", caption: "Behind the lens at a live event" },
  { src: "images/reviewing-take.jpg", caption: "Reviewing a take with the team" },
  { src: "images/camera-setup.jpg", caption: "Camera setup before the shoot" },
  { src: "images/script-reading.jpg", caption: "Reading the script" },
  { src: "images/workshop.jpg", caption: "Leading an outdoor session" },
  { src: "images/on-location.jpg", caption: "On location" },
];
