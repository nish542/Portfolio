import textifyImg from "@/assets/project-textify.jpg";
import autolistImg from "@/assets/project-autolist.png";
import truescanImg from "@/assets/project-truescan.png";
import resumeUrl from "@/assets/resume.pdf?url";

export const RESUME_URL = resumeUrl;
export const EMAIL = "nishant.anand542@gmail.com";
export const GITHUB_USER = "nish542";
export const GITHUB_URL = `https://github.com/${GITHUB_USER}`;
export const LINKEDIN_URL = "https://www.linkedin.com/in/nishant-anand-75b544325/";
export const LEETCODE_URL = "https://leetcode.com/nish542/";
export const LOCATION = "Bengaluru, India";

export const ROLES = [
  "Full Stack Developer",
  "AI/ML Enthusiast",
  "React Engineer",
  "Problem Solver",
  "Backend Developer",
  "CS Undergraduate",
];

export const NAV_LINKS = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "education", label: "Education" },
  { id: "achievements", label: "Awards" },
  { id: "github", label: "GitHub" },
  { id: "contact", label: "Contact" },
];

export const SUMMARY =
  "I'm a Information Science undergraduate at BMS College of Engineering who likes shipping products end to end — from data models and APIs to interfaces people actually enjoy using. Six months at Zeta taught me how real engineering teams build, review and ship. Outside coursework I build AI-powered side projects, grind algorithms, and compete in hackathons.";

export const STATS = [
  { value: 8.61, suffix: "", decimals: 2, label: "CGPA at BMSCE" },
  { value: 6, suffix: " mo", decimals: 0, label: "Industry experience" },
  { value: 200, suffix: "+", decimals: 0, label: "DSA problems solved" },
  { value: 3, suffix: "+", decimals: 0, label: "Shipped projects" },
  { value: 2, suffix: "", decimals: 0, label: "Hackathon finalist" },
  { value: 6, suffix: "+", decimals: 0, label: "Projects made" },
];

export const SKILL_CATEGORIES = [
  "Languages",
  "Frontend",
  "Backend",
  "Database",
  "Cloud & DevOps",
  "AI/ML",
  "Concepts",
] as const;

export type SkillCategory = (typeof SKILL_CATEGORIES)[number];

export const SKILLS: { name: string; category: SkillCategory; level: number }[] = [
  { name: "JavaScript", category: "Languages", level: 92 },
  { name: "TypeScript", category: "Languages", level: 80 },
  { name: "Python", category: "Languages", level: 88 },
  { name: "Java", category: "Languages", level: 90 },
  { name: "C", category: "Languages", level: 95 },
  { name: "SQL", category: "Languages", level: 82 },
  { name: "React", category: "Frontend", level: 93 },
  { name: "Next.js", category: "Frontend", level: 80 },
  { name: "HTML5 & CSS3", category: "Frontend", level: 94 },
  { name: "Automation", category: "Backend", level: 90 },
  { name: "Node.js", category: "Backend", level: 87 },
  { name: "Express", category: "Backend", level: 85 },
  { name: "REST APIs", category: "Backend", level: 89 },
  { name: "MongoDB", category: "Database", level: 86 },
  { name: "MySQL", category: "Database", level: 82 },
  { name: "Azure", category: "Cloud & DevOps", level: 72 },
  { name: "Docker", category: "Cloud & DevOps", level: 74 },
  { name: "Git & GitHub", category: "Cloud & DevOps", level: 91 },
  { name: "CI/CD", category: "Cloud & DevOps", level: 70 },
  { name: "Jenkins", category: "Cloud & DevOps", level: 70 },
  { name: "NLP", category: "AI/ML", level: 76 },
  { name: "Data Structures", category: "Concepts", level: 90 },
  { name: "Algorithms", category: "Concepts", level: 88 },
  { name: "OOP", category: "Concepts", level: 87 },
  { name: "DBMS", category: "Concepts", level: 84 },
  { name: "Operating Systems", category: "Concepts", level: 78 },
  { name: "Computer Networks", category: "Concepts", level: 76 },
];

export const EXPERIENCE = [
  {
    role: "Graduate Intern",
    company: "Zeta",
    period: "6 months",
    location: "Bengaluru, India",
    bullets: [
      "Engineered an automated extracts validation pipeline verifying 42 data fields across 150–200 daily payment transactions for the B2B project (e.g., DE48, MCC, MID) following Agile methodology (sprint planning, reviews, retrospectives), eliminating manual reconciliation and improving data accuracy.",
      "Automated daily execution and report generation via Jenkins CI/CD integration, securely retrieving secrets and API tokens from a vault at deploy time rather than hardcoding credentials; supported backend feature development and mobile application QA testing.",
      "Built an AI agent using the GPT-4o model (GitHub Models) integrated into production workflows, applying Responsible AI and secure development principles — ensuring API tokens, PATs, and access keys were never committed to source control.",
    ],
  },
];

export const PROJECTS = [
  {
    name: "Textify",
    tagline: "AI text summarisation & NLP toolkit",
    description:
      "Textify is a full-stack web application built with React.js, Node.js, Express.js, and MongoDB that provides AI-powered sentence translation and grammar correction using the GPT-4o model (GitHub Models). It also supports Google OAuth authentication for secure sign-in. The backend is deployed on Render, and the frontend is hosted on Vercel.",
    image: textifyImg,
    alt: "AI writing assistance and blog publishing platform.",
    tech: ["React", "Node.js", "MongoDB", "GPT-4o", "Google OAuth"],
    demo: "https://textify-blog.vercel.app",
    repo: `${GITHUB_URL}/Textify_full`,
  },
  {
    name: "AutoList",
    tagline: "Car marketplace platform",
    description:
      "AutoList is an AI-powered web application built with React.js, FastAPI, and Python that uses BLIP, CLIP, and BERT to generate Amazon-ready product titles, descriptions, and metadata from social media images. It features RESTful APIs for AI inference, with the backend deployed on Azure Container Apps and the frontend on Vercel.",
    image: autolistImg,
    alt: "Generates complete product listings from social media posts.",
    tech: ["React", "FastAPI", "Python", "BLIP", "CLIP", "BERT"],
    demo: "https://auto-list.vercel.app",
    repo: `${GITHUB_URL}/AutoList`,
  },
  {
    name: "TrueScan",
    tagline: "Detects misinformation in online content and checks the credibility of information using NLP and ML.",
    description:
      "TrueScan is an AI-powered misinformation detection platform that analyzes news and online content, provides real-time credibility scores, and explains its predictions through an integrated Chrome extension.",
    image: truescanImg,
    alt: "TrueScan fake news detection dashboard concept",
    tech: ["Python", "Flask", "scikit-learn", "React", "NLP"],
    demo: null as string | null,
    repo: `${GITHUB_URL}/TrueScan`,
  },
];

export const EDUCATION = [
  {
    school: "BMS College of Engineering",
    detail: "B.E. Computer Science & Engineering",
    score: "CGPA 8.61",
    period: "Bengaluru",
  },
  { school: "Class XII — CBSE", detail: "Science (PCM + CS)", score: "83.4%", period: "Senior Secondary" },
  { school: "Class X — CBSE", detail: "Secondary School", score: "94.2%", period: "Secondary" },
];

export const ACHIEVEMENTS = [
  { title: "Inter-College Competition Winner", detail: "Secured top positions in multiple college-level competitions, including the Figma2Web challenge." },
  { title: "Hackathon Finalist", detail: "Finalist, SecuraHack and ImpactAI hackathons — advanced to final rounds." },
  { title: "200+ DSA Problems", detail: "Consistent problem solving across arrays, graphs, trees and system design basics." },
  { title: "Academic Distinction", detail: "Maintained an 8.61 CGPA while shipping side projects and interning." },
];

export const TECH_MARQUEE_TOP = [
  "React", "TypeScript", "Node.js", "Python", "MongoDB", "Render", "Java", "Express", "Docker",
];

export const TECH_MARQUEE_BOTTOM = [
  "Azure", "MySQL", "FastAPI", "Jenkins", "C++", "Git", "Automation", "MongoDB", "Java", "NLP", "OOPs", "Algorithms", "CI/CD",
];
