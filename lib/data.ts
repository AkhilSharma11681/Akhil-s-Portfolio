export const siteConfig = {
  name: "Akhil Sharma",
  title: "Full Stack Developer & Data Science Student",
  location: "Delhi, India",
  email: "akhil.sharma2024@nst.rishihood.edu.in",
  github: "https://github.com/AkhilSharma11681",
  description:
    "Akhil Sharma is a Full Stack Developer and Data Science student building real products for real clients with modern web and AI tooling.",
  roles: ["Full Stack Developer", "Data Analyst", "AI Builder"]
};

export const about = {
  bio: "I build polished, production-minded software across web, backend, and AI-assisted workflows. As a B.Tech CS & DS student at Newton School of Technology, I focus on projects with real users, business outcomes, and clean implementation details.",
  college: "Newton School of Technology, Rishihood University",
  degree: "B.Tech CS & DS (2024-2028)"
};

export const skills = {
  languages: ["Python", "JavaScript", "TypeScript", "HTML", "CSS", "SQL"],
  frameworks: ["Next.js", "React", "Node.js", "Express.js"],
  libraries: ["Pandas", "NumPy", "Matplotlib", "Seaborn"],
  tools: ["Git", "Vercel", "Prisma", "MySQL", "Tailwind CSS", "JWT"],
  concepts: ["REST APIs", "Data Structures", "Full Stack Development"]
};

export const skillHighlights = [
  { label: "Frontend Systems", value: 92 },
  { label: "Backend Architecture", value: 88 },
  { label: "AI Product Workflows", value: 84 },
  { label: "Data Analysis", value: 81 }
];

export const projects = [
  {
    title: "The Pause",
    subtitle: "Clinic Management Platform",
    description:
      "A production-grade clinic operations platform built for a real healthcare client, covering appointments, payments, secure access, and AI-assisted workflows.",
    tech: ["Next.js", "TypeScript", "SQL", "Tailwind CSS", "Prisma"],
    features: [
      "Appointment booking",
      "Google Meet auto-generation",
      "Payment tracking",
      "Magic link auth",
      "AI assistant integration"
    ],
    github: "https://github.com/AkhilSharma11681/the-pause",
    live: "",
    category: "Full Stack",
    tag: "Real Client Project",
    accent: "from-blue-500/30 via-cyan-500/10 to-transparent",
    featured: true
  },
  {
    title: "AI Business Chatbot",
    subtitle: "Elite Auto Detailing",
    description:
      "A live AI-powered lead capture and customer service assistant built to help a real business qualify users and showcase services conversationally.",
    tech: ["TypeScript", "Next.js", "Vercel"],
    features: [
      "Conversational AI",
      "Service showcase",
      "Configurable business verticals"
    ],
    github: "",
    live: "https://ai-plumbing-setter.vercel.app",
    category: "AI",
    tag: "Live Product",
    accent: "from-violet-500/30 via-fuchsia-500/10 to-transparent",
    featured: true
  },
  {
    title: "Uber/Ola Ride Data Analysis",
    subtitle: "Exploratory Data Analysis",
    description:
      "A ride-sharing analytics project using Python notebooks to uncover behavioral trends, pricing patterns, and dataset-driven visual insights.",
    tech: ["Python", "Pandas", "Matplotlib", "Seaborn", "Jupyter Notebook"],
    features: ["EDA workflow", "Visual storytelling", "Insight extraction"],
    github: "https://github.com/AkhilSharma11681/SectionC_Group04_Uber-Ola-Ride-Analytics",
    live: "",
    category: "Data Science",
    tag: "Data Science",
    accent: "from-emerald-500/30 via-teal-500/10 to-transparent",
    featured: false
  },
  {
    title: "CRUD API",
    subtitle: "Cart Management System",
    description:
      "A RESTful backend service with persistent storage, Prisma ORM modeling, and clean API structure for cart and product operations.",
    tech: ["Node.js", "Express.js", "Prisma ORM", "MySQL"],
    features: ["REST API design", "Database integration", "CRUD endpoints"],
    github: "",
    live: "",
    category: "Backend",
    tag: "Backend",
    accent: "from-amber-500/30 via-orange-500/10 to-transparent",
    featured: false
  }
] as const;

export const experience = [
  {
    role: "Full Stack Developer",
    company: "The Pause Clinic",
    summary:
      "Building a clinic management product used by a real client, with authentication, scheduling, payments, and AI-supported features."
  },
  {
    role: "AI Developer",
    company: "Elite Auto Detailing",
    summary:
      "Designed and shipped an AI customer service chatbot for lead capture, business discovery, and adaptable deployment across service niches."
  }
];

export const education = [
  {
    title: "B.Tech CS & DS",
    institution: "Newton School of Technology",
    period: "2024-2028"
  },
  {
    title: "Class XII",
    institution: "BS International Public School Delhi",
    period: "Completed"
  },
  {
    title: "Class X",
    institution: "Our Lady of Fatima Convent",
    period: "Completed"
  }
];

export const contactLinks = [
  { label: "Email", href: "mailto:akhil.sharma2024@nst.rishihood.edu.in" },
  { label: "GitHub", href: "https://github.com/AkhilSharma11681" }
];
