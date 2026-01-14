
import { Experience, Project, SkillCategory, Certification, Education } from './types';

export const PERSONAL_INFO = {
  name: "Tony Ayda",
  title: "Software Developer",
  email: "tonyayda.dev@gmail.com",
  phone: "+961-76 120 674",
  location: "Amioun, Lebanon",
  github: "https://github.com/itsTony4dev",
  linkedin: "https://linkedin.com/in/tony-ayda",
  cvUrl: "#", // Replace with actual hosted CV link
  gmailLink: "https://mail.google.com/mail/?view=cm&fs=1&to=tonyayda.dev@gmail.com",
  summary: "Backend-focused full-stack developer with hands-on experience building scalable APIs, real-time systems, and web scraping solutions. Strong in Node.js, MongoDB, PostgreSQL, and clean architectural design. I focus on clarity, performance, and delivering systems that solve real problems — not just pass tests."
};

export const EXPERIENCES: Experience[] = [
  {
    role: "Backend Developer",
    company: "DeveLeb",
    period: "July 2024 - Present",
    points: [
      "Architected and developed a backend system supporting 200+ concurrent users through optimized PostgreSQL database design.",
      "Established comprehensive CI/CD pipelines using GitHub Actions, resulting in 40% faster deployment time.",
      "Developed a custom TypeScript + Zod type-checking framework reducing debugging time by 20 hours monthly.",
      "Achieved 80% test coverage using Vitest for unit and integration testing.",
      "Engineered automated web scraping solutions using Puppeteer and Cheerio with 95% accuracy for job postings."
    ]
  },
  {
    role: "Backend Developer Volunteer",
    company: "961 News",
    period: "Oct 2024 - Nov 2024",
    points: [
      "Contributed to backend development of a news management platform.",
      "Implemented efficient media handling system using Multer for image and video uploads.",
      "Built secure RESTful APIs with rate limiting for content management to reduce DoS attack risks."
    ]
  },
  {
    role: "Frontend Intern",
    company: "ITSC",
    period: "Sept 2023 - Oct 2023",
    points: [
      "Built and maintained responsive web interfaces using React and TailwindCSS.",
      "Collaborated with developers to fix bugs and improve usability, reducing reported UI issues by ~20%.",
      "Gained hands-on experience with version control (Git) contributing to team discussions."
    ]
  }
];

export const PROJECTS: Project[] = [
  {
    title: "Devcord",
    description: "Real-time Developers Communication Platform",
    githubUrl: "https://github.com/itsTony4dev",
    liveUrl: "https://devcord.me",
    points: [
      "Built a secure real-time chat platform with JWT authentication and role-based access.",
      "Implemented Socket.IO messaging with code snippet syntax highlighting.",
      "Developed a custom job scraper bot (95% accuracy) from trusted sources.",
      "Designed a code playground for HTML/CSS/JS and React with live preview."
    ],
    technologies: ["Express.js", "React.js", "Node.js", "MongoDB", "Socket.io", "JWT"]
  },
  {
    title: "CTServices",
    description: "E-commerce Platform",
    githubUrl: "https://github.com/itsTony4dev",
    points: [
      "Built a full eCommerce stack with frontend UI, inventory logic, and admin panel.",
      "Developed dynamic routing, cart features, and secure checkout logic.",
      "Engineered inventory management system with real-time stock updates."
    ],
    technologies: ["PHP", "MySQL", "JavaScript", "AJAX", "HTML", "CSS"]
  }
];

export const SKILLS: SkillCategory[] = [
  { name: "Programming", skills: ["JavaScript", "TypeScript", "Go", "PHP", "Java", "C#", "Dart"] },
  { name: "Backend", skills: ["Node.js", "Express.js", "RESTful APIs", "Socket.io", "PostgreSQL", "MongoDB", "MySQL"] },
  { name: "Frontend", skills: ["React.js", "TailwindCSS", "Flutter", "HTML", "CSS"] },
  { name: "DevOps & Tools", skills: ["Docker", "Git", "GitHub Actions", "CI/CD"] },
  { name: "Testing", skills: ["Vitest", "Jest", "Unit Testing", "Integration Testing"] },
  { name: "Other", skills: ["Web Scraping (Puppeteer, Cheerio)", "API Design", "System Architecture"] }
];

export const EDUCATION: Education[] = [
  {
    degree: "Bachelor of Science in Computer Science",
    institution: "Lebanese International University (LIU)",
    period: "Oct 2022 - June 2025",
    details: ["GPA: 3.7/4.0", "Expected Graduation: June 2025"]
  }
];

export const CERTIFICATIONS: Certification[] = [
  { name: "Network Security", date: "July 2025" },
  { name: "CCNA: Switching, Routing, and Wireless Essentials", date: "June 2025" },
  { name: "IT Essentials 8", date: "May 2025" },
  { name: "CCNAv7: Introduction to Networks", date: "March 2024" }
];

export const LANGUAGES = [
  { name: "Arabic", level: "Native" },
  { name: "English", level: "Professional Working Proficiency" },
  { name: "French", level: "Conversational" }
];
