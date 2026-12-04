export interface ProjectItem {
  number: string;
  title: string;
  category: string;
  problem: string;
  description: string;
  highlights: string[];
  tech: string[];
  status: string;
  image?: string;
  images?: string[];
  imageOrientation?: "landscape" | "portrait";
  visualType: "screenshot" | "architecture" | "release-brief";
  visualCaption?: string;
  link?: string;
  github?: string;
  featured: boolean;
}

export interface ExperienceItem {
  role: string;
  company: string;
  period: string;
  verified: boolean;
  description: string;
  responsibilities: string[];
  tech: string[];
}

export interface AchievementItem {
  title: string;
  recognition: string;
  organization: string;
  year: string;
  verified: boolean;
  details: string;
}

export interface EducationItem {
  degree: string;
  specialization: string;
  institution: string;
  period: string;
  performance: string;
  highlights: string[];
}

export interface CertificationItem {
  name: string;
  issuer: string;
  note?: string;
  verificationUrl?: string;
}

export const profile = {
  name: "Priyanshu Kushwaha",
  title: "Full-Stack Developer & Cloud Cybersecurity Builder",
  tagline:
    "Building reliable full-stack applications, cloud infrastructure, and security tooling with an emphasis on real-world utility.",
  shortAbout:
    "I'm Priyanshu — a developer exploring the intersection of software engineering, cloud infrastructure and cybersecurity.",
  bio: "I am a Bachelor of Computer Applications (BCA) student specializing in Cloud & Cybersecurity at Scope Global Skills University, Bhopal. My work spans full-stack web engineering, endpoint security tooling, and applied defensive/offensive security practice. Previously a Python Developer Intern at Hackveda, I focus on building software that holds up in production and thinking critically about how systems fail and stay resilient.",
  focus: "Full-Stack Engineering, Endpoint Security Tooling & Cloud Infrastructure",
  email: "priyanshu18181@gmail.com",
  github: "https://github.com/priyanshu-x",
  linkedin: "https://linkedin.com/in/priyanshu-x",
  tryhackme: "https://tryhackme.com/p/pr1yanshu",
  location: "Bhopal, Madhya Pradesh, India",
};

export const projects: ProjectItem[] = [
  {
    number: "01",
    title: "BlackBox",
    category: "Endpoint Security & Telemetry",
    problem:
      "Security teams and developers lack lightweight, encrypted endpoint telemetry tooling that combines automated vulnerability checks with centralized threat triage.",
    description:
      "An encrypted endpoint telemetry framework designed for AI-assisted threat analysis, centralized monitoring dashboards, and automated vulnerability assessment workflows.",
    highlights: [
      "Implemented Fernet-encrypted telemetry transport between endpoint agents and Flask backend.",
      "Built centralized monitoring dashboards and automated vulnerability assessment workflows.",
      "Tested and hardened across 15+ user environments with PyInstaller executable packaging.",
    ],
    tech: ["Python", "Flask", "Fernet Encryption", "Gemini API", "PyInstaller"],
    status: "Deployed",
    visualType: "architecture",
    visualCaption: "Architecture illustration — Encrypted endpoint telemetry pipeline",
    link: "https://blackbox-v3.onrender.com",
    github: "https://github.com/Priyanshu-x/BlackBox",
    featured: true,
  },
  {
    number: "02",
    title: "WhatsApp Forensic Analyzer",
    category: "Digital Forensics",
    problem:
      "Forensic workflows require structured extraction and inspection of chat artifacts without altering source evidence or relying on ad-hoc scripts.",
    description:
      "A flagship digital forensics software release distributed via dedicated versioned builds (v2.0.0 → v2.1.0) for structured WhatsApp artifact investigation.",
    highlights: [
      "Shipped public versioned releases (v2.0.0 and v2.1.0) on GitHub Releases.",
      "Designed for repeatable forensic investigation workflows with trial-access distribution.",
    ],
    tech: ["Python", "Digital Forensics", "Release Engineering"],
    status: "Released (v2.1.0)",
    visualType: "release-brief",
    visualCaption: "Verified release record — GitHub WFA-Releases (v2.1.0)",
    github: "https://github.com/Priyanshu-x/WFA-Releases",
    featured: true,
  },
  {
    number: "03",
    title: "Kaizen",
    category: "Full-Stack Financial Analytics",
    problem:
      "Active traders struggle to separate emotional decisions from statistical performance without a dedicated, distraction-free analytics and journaling workflow.",
    description:
      "A specialized full-stack trading journal and analytics platform for tracking daily options trades, profit/loss trends, and net financial balance.",
    highlights: [
      "Built interactive P&L breakdowns, monthly trend charts, and daily trade journaling.",
      "Integrated Firebase Authentication with a Node.js, Express, and MongoDB API layer.",
    ],
    tech: ["React", "Vite", "Tailwind CSS", "Firebase", "Node.js", "Express", "MongoDB"],
    status: "Live",
    image: "/kaizen.png",
    images: ["/kaizen.png", "/kaizen-2.png", "/kaizen-3.png", "/kaizen-4.png", "/kaizen-5.png"],
    imageOrientation: "landscape",
    visualType: "screenshot",
    link: "https://kaizen-log.vercel.app/",
    github: "https://github.com/Priyanshu-x/kaizen",
    featured: true,
  },
  {
    number: "04",
    title: "File-Board",
    category: "Web Infrastructure & File Sharing",
    problem:
      "Transferring files quickly across devices or public environments often forces sign-ups, leaving stale files exposed indefinitely.",
    description:
      "A Flask-based temporary file-sharing board supporting chunked uploads up to 1 GB, automatic 15-minute file expiry, admin moderation, and PostgreSQL/Redis fallback mechanisms.",
    highlights: [
      "Engineered chunked file uploads up to 1 GB with automatic 15-minute TTL cleanup.",
      "Implemented admin preservation controls and PostgreSQL/Redis storage fallback.",
    ],
    tech: ["Flask", "Python", "PostgreSQL", "Redis", "SQLite/MySQL", "Bootstrap"],
    status: "Live",
    image: "/file-board.png",
    images: ["/file-board.png", "/file-board-2.png", "/file-board-3.png", "/file-board-4.png"],
    imageOrientation: "landscape",
    visualType: "screenshot",
    link: "https://file-board.onrender.com/",
    github: "https://github.com/Priyanshu-x/file-board",
    featured: false,
  },
  {
    number: "05",
    title: "Chattr",
    category: "Real-Time Systems",
    problem:
      "Lightweight group and anonymous conversations shouldn't require heavy onboarding flows to establish real-time WebSocket rooms.",
    description:
      "A real-time chat platform built on Socket.IO with ephemeral identity selection, Cloudinary media support, Gemini AI features, and JWT-based admin controls.",
    highlights: [
      "Architected low-latency bidirectional messaging using Node.js, Express, and Socket.IO.",
      "Added JWT-secured admin moderation, Cloudinary media handling, and Gemini AI integration.",
    ],
    tech: ["React", "Node.js", "Express", "Socket.IO", "MongoDB", "Cloudinary", "JWT"],
    status: "Live",
    image: "/chattr.png",
    images: ["/chattr.png", "/chattr-2.png", "/chattr-3.png", "/chattr-4.png", "/chattr-5.png"],
    imageOrientation: "landscape",
    visualType: "screenshot",
    link: "https://chattr-x.onrender.com/",
    github: "https://github.com/Priyanshu-x/Chattr",
    featured: false,
  },
  {
    number: "06",
    title: "FocusLock",
    category: "Android Mobile Engineering",
    problem:
      "Standard software timers are too easy to dismiss mid-session when users try to enforce deep work on mobile devices.",
    description:
      "An Android digital-detox application using Device Admin enforcement to lock device access and block distracting apps until the countdown timer finishes.",
    highlights: [
      "Integrated Android Device Admin privileges to prevent premature timer bypass.",
      "Built preset and custom countdown modes tailored for distraction-free study sessions.",
    ],
    tech: ["Android", "Flutter", "Kotlin/Java"],
    status: "Completed",
    image: "/focus-lock.png",
    images: ["/focus-lock.png", "/focus-lock-2.png", "/focus-lock-3.png", "/focus-lock-4.jpg"],
    imageOrientation: "portrait",
    visualType: "screenshot",
    github: "https://github.com/Priyanshu-x/focuslock",
    featured: false,
  },
];

export const skills: Record<string, string[]> = {
  "Programming Languages": ["Python", "JavaScript", "TypeScript"],
  "Frontend Development": ["React", "Next.js", "Tailwind CSS", "HTML5", "CSS3", "Flutter"],
  "Backend Development": ["Node.js", "Express.js", "FastAPI", "Django", "Flask", "Socket.IO"],
  Databases: ["PostgreSQL", "MongoDB", "MySQL", "Redis", "SQLite"],
  "Cloud & Infrastructure": ["AWS", "Google Cloud Platform (GCP)", "Docker", "GitHub Actions", "Linux"],
  Cybersecurity: [
    "Vulnerability Assessment",
    "Threat Analysis",
    "Endpoint Security",
    "System Hardening",
    "Kali Linux",
    "Nmap",
    "Burp Suite",
    "Wireshark",
    "Metasploit",
    "Cisco Packet Tracer",
  ],
  "Tools & Platforms": ["Git", "GitHub", "Firebase", "Cloudinary", "Fernet Encryption", "PyInstaller"],
  "Core Areas": ["Full-Stack Engineering", "Cloud Computing", "Cybersecurity & Red Teaming", "Applied AI"],
};

export const experience: ExperienceItem[] = [
  {
    role: "Python Developer Intern",
    company: "Hackveda Pvt. Ltd.",
    period: "Aug 2025 – Nov 2025",
    verified: true,
    description:
      "Built and maintained production Python software while hardening application authentication, debugging core modules, and supporting deployment cycles.",
    responsibilities: [
      "Developed Python-based software solutions and resolved 10+ critical software defects.",
      "Implemented authentication and authorization mechanisms to strengthen application security.",
      "Collaborated on testing, debugging, deployment, and ongoing maintenance.",
    ],
    tech: ["Python", "Authentication", "Testing", "Deployment"],
  },
  {
    role: "Cybersecurity Intern (Role & dates pending verification)",
    company: "Indian Cyber Academy",
    period: "Dates pending verification",
    verified: false,
    description:
      "Cybersecurity internship and hands-on security training with Indian Cyber Academy. Exact tenure dates and official role title are marked for confirmation.",
    responsibilities: [
      "Practical security coursework and hands-on defensive/offensive lab exercises.",
    ],
    tech: ["Cybersecurity", "Network Security", "Linux"],
  },
];

export const achievements: AchievementItem[] = [
  {
    title: "36th CII National WorkSkills Competition",
    recognition: "First Prize — Cybersecurity",
    organization: "Confederation of Indian Industry (CII)",
    year: "2026",
    verified: true,
    details: "Awarded 1st Prize nationally in the Cybersecurity skill track.",
  },
  {
    title: "36th CII Regional WorkSkills Competition",
    recognition: "First Prize — Cybersecurity",
    organization: "Confederation of Indian Industry (CII)",
    year: "2025",
    verified: true,
    details: "Placed 1st regionally in Cybersecurity, advancing to the national stage.",
  },
  {
    title: "ICAI International Conference on Emerging Technologies in AI",
    recognition: "Winner — Best AI Tool Presentation",
    organization: "ICAI International Conference",
    year: "Verified in CV",
    verified: true,
    details: "Recognized under the AI Tool Presentation category.",
  },
  {
    title: "SGSU Hackathon",
    recognition: "Winner — Team Lead",
    organization: "Scope Global Skills University",
    year: "Verified in CV",
    verified: true,
    details: "Led the winning team and secured ₹3,000 cash prize.",
  },
  {
    title: "Safe Click Hackathon 2.0",
    recognition: "Second Runner-Up",
    organization: "Safe Click Cyber Safety Initiative",
    year: "Year pending verification",
    verified: false,
    details: "Recognized as Second Runner-Up for cyber safety innovation.",
  },
];

export const education: EducationItem[] = [
  {
    degree: "Bachelor of Computer Applications (BCA)",
    specialization: "Cloud & Cybersecurity",
    institution: "Scope Global Skills University (SGSU), Bhopal",
    period: "2024 – 2027",
    performance: "CGPA: 9.0 / 10",
    highlights: [
      "Focused on cloud architecture, operating systems, networking, and application security.",
      "Active Member of Coders Club, NSS Volunteer, and Team Lead for SGSU Hackathon winning team.",
    ],
  },
];

export const certifications: CertificationItem[] = [
  {
    name: "AWS Certified Cloud Practitioner",
    issuer: "Amazon Web Services",
    note: "Foundational cloud architecture, IAM, security, and billing concepts.",
  },
  {
    name: "TryHackMe — Top 5% Learner",
    issuer: "TryHackMe",
    note: "77+ completed rooms across OWASP Top 10, Web Security, OSINT, Linux, Networking, and Privilege Escalation. Badges: OWASP Top 10, OhSINT, Hash Cracker, Blue, cat linux.txt, Cyber Ready.",
    verificationUrl: "https://tryhackme.com/p/pr1yanshu",
  },
];

const formatSkills = () =>
  Object.entries(skills)
    .map(([category, items]) => `${category}\n${items.map((skill) => `  - ${skill}`).join("\n")}`)
    .join("\n\n");

export const terminalCommands: Record<string, string> = {
  help: `Available commands:
  about        - Display profile summary
  skills       - Show technical capabilities
  projects     - List featured & shipped projects
  experience   - Show work experience
  achievements - Show competition awards & recognition
  education    - Show education details
  certs        - Show certifications & labs
  contact      - Show contact information
  resume       - Resume download paths
  clear        - Clear terminal
  matrix       - Trigger matrix animation
  ascii        - Show PK ASCII mark
  ls projects  - List projects Unix-style
  cat about.txt - Display full biography
  whoami       - Who am I?
  pwd          - Print working directory
  date         - Show current date
  uname        - System information`,

  about: `${profile.name}
${profile.title}
Location: ${profile.location}

${profile.shortAbout}`,

  skills: formatSkills(),

  projects: projects
    .map(
      (p) =>
        `[${p.number}] ${p.title} — ${p.category} (${p.status})
    ${p.description}
    Tech: ${p.tech.join(", ")}${p.github ? `\n    GitHub: ${p.github}` : ""}${
          p.link ? `\n    Live: ${p.link}` : ""
        }`
    )
    .join("\n\n"),

  experience: experience
    .map(
      (item) => `${item.role} @ ${item.company}
   Period: ${item.period}
   ${item.description}`
    )
    .join("\n\n"),

  achievements: achievements
    .map(
      (a, i) => `[${i + 1}] ${a.recognition} — ${a.title} (${a.year})
   ${a.details}`
    )
    .join("\n\n"),

  education: education
    .map(
      (e) => `${e.degree} — ${e.specialization}
   ${e.institution} (${e.period}) | ${e.performance}
   ${e.highlights.map((h) => `• ${h}`).join("\n   ")}`
    )
    .join("\n\n"),

  certs: certifications
    .map(
      (c, i) =>
        `[${i + 1}] ${c.name} (${c.issuer})${c.note ? `\n    ${c.note}` : ""}${
          c.verificationUrl ? `\n    Link: ${c.verificationUrl}` : ""
        }`
    )
    .join("\n\n"),

  contact: `Email:    ${profile.email}
GitHub:   ${profile.github}
LinkedIn: ${profile.linkedin}
Location: ${profile.location}`,

  resume: `Available Resume Tracks (in /public):
  1. Cybersecurity & Cloud -> /Resume Cyber.pdf
  2. Full-Stack Engineering -> /Resume FSD.pdf
Use the "Download Resume" button in Portfolio view for one-click download.`,

  whoami: `${profile.name} — ${profile.title}`,

  pwd: `/home/${profile.name.toLowerCase().replace(" ", "_")}/portfolio`,

  date: new Date().toString(),

  uname: `PortfolioOS 2.0.0 x86_64 — React + TypeScript + Three.js`,

  "ls projects": projects
    .map((p) => `drwxr-xr-x  ${p.number}_${p.title.toLowerCase().replace(/\s+/g, "-")}/`)
    .join("\n"),

  "cat about.txt": profile.bio,

  ascii: `
   ██████╗ ██╗  ██╗
   ██╔══██╗██║ ██╔╝
   ██████╔╝█████╔╝ 
   ██╔═══╝ ██╔═██╗ 
   ██║     ██║  ██╗
   ╚═╝     ╚═╝  ╚═╝
   Priyanshu Kushwaha
   Code · Cloud · Security`,
};
