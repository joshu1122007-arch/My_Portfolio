/**
 * Centralized portfolio content for Anthony Joshua L.
 * Edit text, links, and items here without modifying React components.
 */

export const portfolioData = {
  navigation: [
    { label: "About", href: "#about" },
    { label: "Skills", href: "#skills" },
    { label: "Projects", href: "#projects" },
    { label: "Education", href: "#education" },
    { label: "Contact", href: "#contact" },
  ],

  hero: {
    brandName: "Anthony Joshua L",
    kicker: "B.Tech CSE (AI & ML) · REVA University",
    name: "Anthony Joshua L",
    tagline: "CSE (AI & ML) student building practical, human-centered tech.",
    intro:
      "Computer Science Engineering student specializing in AI and ML, with a strong interest in software development and problem-solving. Seeking internship and entry-level opportunities in software engineering and AI/ML.",
    primaryCta: { label: "View Projects", href: "#projects" },
    secondaryCta: { label: "Contact Me", href: "#contact" },
    resumeCta: { label: "Download Resume", href: "/resume.pdf" },
    visualCard: {
      topLeft: "AI & ML Systems",
      topRight: "Bengaluru, India",
      bottomLeft: "Python · DSA · Data Analysis",
      bottomRight: "Class of 2029",
    },
  },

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
  },

  skills: {
    heading: "Skills",
    lead: "Technical Foundations & Focus Areas",
    groups: [
      {
        category: "Programming",
        items: ["Python"],
      },
      {
        category: "Computer Science",
        items: ["Data Structures and Algorithms"],
      },
      {
        category: "Data",
        items: ["Data Analysis and Data Visualization using Python"],
      },
      {
        category: "AI-Assisted Development",
        items: ["IBM Bob (idea exploration, coding assistance, debugging, testing)"],
      },
      {
        category: "Areas of Interest",
        items: [
          "Artificial Intelligence",
          "Machine Learning",
          "Software Development",
        ],
      },
    ],
  },

  projects: {
    heading: "Projects",
    lead: "Featured Work",
    items: [
      {
        id: "lifeline",
        title: "Lifeline: AI-Driven Healthcare Management Platform",
        context:
          "HackVerse 2.0 (MAHE), a 36-hour hackathon at MIT Bengaluru · Team C-JAM · REVA University",
        summary:
          "Healthcare technology concept designed to make patient information accessible and connected across healthcare facilities, solving fragmented medical records and patients' dependence on physical reports when visiting different hospitals.",
        highlights: [
          "Designed around secure access for authorized healthcare professionals to view relevant patient information across facilities",
          "Used IBM Bob for idea exploration, coding assistance, debugging and testing",
          "Built and refined with teammates in 36 hours through rapid prototyping and teamwork",
        ],
        tags: ["Healthcare", "AI", "Hackathon", "Python"],
        // Leave as "#" for placeholder, or set to "" to hide the button
        githubUrl: "#",
        demoUrl: "#",
      },
    ],
    comingSoon: {
      title: "More projects coming soon",
      description:
        "Currently exploring new builds in artificial intelligence, machine learning, and software engineering.",
      note: "Next up · Python, Data Analysis & ML experiments",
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
      },
      {
        degree: "Pre-University Course (1st & 2nd PUC)",
        institution: "New Horizon PU College",
        period: "Completed",
        current: false,
      },
      {
        degree: "Secondary Education (10th Grade)",
        institution: "Deva Matha Central School",
        period: "Completed",
        current: false,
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
        role: "Participant, HackVerse 2.0 (MAHE)",
        organization: "MIT Bengaluru",
        details: "36-hour hackathon · Team C-JAM",
        summary:
          "Collaborated with teammates from REVA University to conceptualize, prototype, and refine Lifeline, an AI-driven healthcare management platform.",
      },
    ],
  },

  contact: {
    heading: "Contact",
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
