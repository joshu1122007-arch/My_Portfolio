/**
 * Centralized portfolio content for Anthony Joshua L.
 * Edit text, links, and items here without modifying React components.
 */

export const portfolioData = {
  navigation: [
    { label: "Projects", href: "/projects" },
    { label: "About", href: "/about" },
    { label: "Skills", href: "/skills" },
    { label: "Education", href: "/education" },
    { label: "Contact", href: "/contact" },
  ],

  hero: {
    brandName: "Anthony Joshua L",
    masthead: "PORTFOLIO",
    greeting: "Hello, I'm",
    name: "Anthony Joshua L",
    roleLine: "CSE (AI & ML) Student · REVA University",
    kickerLeft: "CSE (AI & ML) · Software & AI",
    kickerRight: "Bengaluru, India",
    tagline: "CSE (AI & ML) student building practical, human-centered tech.",
    intro:
      "Computer Science Engineering student specializing in AI and ML, with a strong interest in software development and problem-solving. Seeking internship and entry-level opportunities in software engineering and AI/ML.",
    primaryCta: { label: "View Projects", href: "/projects" },
    secondaryCta: { label: "Contact Me", href: "/contact" },
    resumeCta: { label: "Download Resume", href: "/resume.pdf" },
    highlights: [
      { value: "2029", label: "Expected B.Tech", href: "/education" },
      { value: "36 hrs", label: "HackVerse Prototype", href: "/about" },
      { value: "02", label: "Featured Builds", href: "/projects" },
    ],
    portrait: {
      src: "/assets/aistudio/My_pic_01ff665f.jpg",
      alt: "Portrait of Anthony Joshua L",
      captionLeft: "AI & ML · Software",
      captionRight: "Class of 2029",
    },
    visualCard: {
      topLeft: "AI & ML · Software",
      topRight: "Class of 2029",
      bottomLeft: "Python · React · PostgreSQL",
      bottomRight: "REVA University",
    },
  },

  marqueeItems: [
    "CSE (AI & ML)",
    "Python",
    "React.js",
    "Supabase",
    "PostgreSQL",
    "Data Structures & Algorithms",
    "Data Analysis",
    "HackVerse 2.0",
    "REVA University",
  ],

  about: {
    heading: "About",
    lead: "Background & Engineering Approach",
    bio: "I am a Computer Science and Engineering (AI & ML) undergraduate at REVA University, Bengaluru, focused on building practical software solutions and strengthening my foundations in algorithms, Python, and data analysis. I enjoy rapid prototyping and collaborative problem-solving—most recently working with my team in a 36-hour hackathon to build a connected healthcare platform from concept to working prototype.",
    quickFacts: [
      {
        label: "Degree",
        value: "B.Tech CSE (AI & ML), REVA University, Bengaluru",
      },
      {
        label: "Graduation",
        value: "Expected 2029",
      },
      {
        label: "Location",
        value: "Based in Bengaluru, India",
      },
    ],
    statementCard: {
      quote:
        "Good engineering is not just how software looks, but how reliably it solves real human problems.",
      signature: "Anthony Joshua L",
      ctaLabel: "Let's build something great together.",
      ctaHref: "/contact",
    },
  },

  skills: {
    heading: "Skills",
    lead: "Technical Foundations & Focus Areas",
    groups: [
      {
        category: "Programming",
        items: ["Python"],
        evidence:
          "Primary language for coursework, algorithmic problem-solving, data analysis workflows, and rapid hackathon prototyping.",
      },
      {
        category: "Computer Science",
        items: ["Data Structures and Algorithms"],
        evidence:
          "Completed structured coursework in Python covering arrays, linked lists, trees, sorting, recursion, and complexity analysis.",
      },
      {
        category: "Data",
        items: ["Data Analysis and Data Visualization using Python"],
        evidence:
          "Certified by IBM in Data Analysis Using Python and Data Visualization Using Python for exploring and presenting datasets.",
      },
      {
        category: "AI-Assisted Development",
        items: ["IBM Bob (idea exploration, coding assistance, debugging, testing)"],
        evidence:
          "Applied during the 36-hour HackVerse 2.0 hackathon with Team C-JAM to iterate on Lifeline features, debug logic, and validate flows.",
      },
      {
        category: "Areas of Interest",
        items: [
          "Artificial Intelligence",
          "Machine Learning",
          "Software Development",
        ],
        evidence:
          "Focused on combining AI/ML coursework at REVA University with full-stack software projects such as BlogDex and Lifeline.",
      },
    ],
  },

  projects: {
    heading: "Selected Projects",
    lead: "Featured Work",
    githubAllLabel: "View GitHub",
    githubAllUrl: "https://github.com/joshu1122007-arch",
    items: [
      {
        id: "blogdex",
        index: "01",
        category: "Full-Stack Web",
        subtitle: "Full-Stack Social Blogging · React & Supabase",
        title: "BlogDex: Full-Stack Social Blogging Platform",
        context: "Full-Stack Web Application · React.js, Supabase & PostgreSQL",
        summary:
          "A full-stack social blogging platform combining content creation, social networking, and community interaction—featuring real-time updates, multilingual post translation, personalized feeds, and database-level security.",
        highlights: [
          "Built with React.js, React Router, and Supabase for authentication, file storage, real-time notifications, and For You / Following feeds",
          "Added multilingual post translation across 80+ languages using the MyMemory Translation API alongside search, bookmark collections, and user profiles",
          "Structured PostgreSQL tables with Row Level Security (RLS) policies, database triggers, and an admin moderation dashboard",
        ],
        tags: ["React.js", "Supabase", "PostgreSQL", "JavaScript", "Vercel"],
        githubUrl: "https://github.com/joshu1122007-arch/BlogDex",
        demoUrl: "https://blog-dex.vercel.app/",
        previewType: "blogdex",
        screenshots: [
          {
            src: "/assets/aistudio/Screenshot_2026-12-11_090955_0dce03ad.png",
            alt: "BlogDex welcome and registration screens powered by Supabase Auth",
            caption: "Authentication & Onboarding — Secure sign-up and login backed by Supabase Auth",
          },
          {
            src: "/assets/aistudio/Screenshot_2026-12-11_091613_083fa6f4.png",
            alt: "BlogDex home feed with For You and Following tabs, search bar, and Trending Topics sidebar",
            caption: "Home Feed & Discovery — For You / Following streams, search, and trending topics",
          },
          {
            src: "/assets/aistudio/Screenshot_2026-12-11_091604_d882d882.png",
            alt: "BlogDex inline multilingual translation converting an English post into Japanese via MyMemory API",
            caption: "Multilingual Translation — Real-time post translation across 80+ languages via MyMemory API",
          },
          {
            src: "/assets/aistudio/Screenshot_2026-12-11_092139_fe2e609a.png",
            alt: "BlogDex Share a thought post composer modal with image attachment support",
            caption: "Post Composer — Create text posts with optional image uploads",
          },
        ],
      },
      {
        id: "lifeline",
        index: "02",
        category: "Hackathon & AI",
        subtitle: "Hackathon Team Project · HackVerse 2.0",
        title: "Lifeline: AI-Driven Healthcare Management Platform",
        context:
          "HackVerse 2.0 (MAHE), a 36-hour hackathon at MIT Bengaluru · Team C-JAM · REVA University",
        summary:
          "A 36-hour team hackathon project built with Team C-JAM at HackVerse 2.0 (MIT Bengaluru) to make patient information accessible and connected across healthcare facilities, solving fragmented medical records and reliance on physical reports. Repositories are hosted on teammates' GitHub accounts.",
        highlights: [
          "Designed around secure access for authorized healthcare professionals to view relevant patient information across facilities",
          "Used IBM Bob for idea exploration, coding assistance, debugging and testing",
          "Built and refined collaboratively with teammates in 36 hours through rapid prototyping",
        ],
        tags: ["Healthcare", "AI", "Hackathon", "Team Project", "Python"],
        githubRepos: [
          {
            label: "Frontend Repo",
            url: "https://github.com/meghababu153-sudo/Lifeline-front",
          },
          {
            label: "Backend Repo",
            url: "https://github.com/Chaitanya2107-glitch/lifeline-backend",
          },
        ],
        demoUrl: "",
        previewType: "lifeline",
      },
    ],
    comingSoon: {
      index: "03",
      subtitle: "In Progress · AI & Software",
      title: "More projects coming soon",
      description:
        "Currently exploring new builds in artificial intelligence, machine learning, and software engineering.",
      note: "Python · Data Analysis · ML Experiments",
    },
  },

  education: {
    heading: "Education",
    lead: "Academic Timeline",
    items: [
      {
        degree: "B.Tech, Computer Science and Engineering (AI & ML)",
        institution: "REVA University, Bengaluru",
        period: "Expected 2029",
        current: true,
        focus:
          "Undergraduate specialization in Artificial Intelligence, Machine Learning, core computer science, and practical software engineering.",
      },
      {
        degree: "Pre-University Course (1st & 2nd PUC)",
        institution: "New Horizon PU College",
        period: "Completed",
        current: false,
        focus:
          "Higher secondary science and mathematics foundation preparing for undergraduate computer science engineering.",
      },
      {
        degree: "Secondary Education (10th Grade)",
        institution: "Deva Matha Central School",
        period: "Completed",
        current: false,
        focus:
          "Completed secondary schooling with foundational mathematics, science, and analytical coursework.",
      },
    ],
  },

  certifications: {
    heading: "Certifications",
    lead: "Verified Coursework",
    items: [
      {
        title: "Complete Data Structures and Algorithms Course in Python",
        issuer: "Udemy",
      },
      {
        title: "Data Analysis Using Python",
        issuer: "IBM",
      },
      {
        title: "Data Visualization Using Python",
        issuer: "IBM",
      },
    ],
  },

  experience: {
    heading: "Achievements & Experience",
    lead: "Hackathons & Collaboration",
    items: [
      {
        index: "01",
        role: "Participant, HackVerse 2.0 (MAHE)",
        organization: "MIT Bengaluru",
        details: "36-hour hackathon · Team C-JAM",
        summary:
          "Collaborated with teammates from REVA University to conceptualize, prototype, and refine Lifeline, an AI-driven healthcare management platform.",
      },
    ],
  },

  contact: {
    heading: "Let's Work Together",
    lead: "Get in Touch",
    description:
      "Open to internships, collaborative projects, and entry-level opportunities in software engineering and AI/ML.",
    email: "joshu1122007@gmail.com",
    phone: "+91 8296779026",
    linkedin: "https://linkedin.com/in/anthony-joshua-35234b384",
    github: "https://github.com/joshu1122007-arch",
  },

  footer: {
    copyright: "© 2026 Anthony Joshua L",
  },
};
