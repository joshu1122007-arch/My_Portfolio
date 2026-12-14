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
    resumeCta: {
      label: "Download Resume",
      href: "/assets/aistudio/Anthony_Joshua_L_Updated_Resume_e58ca184.pdf",
    },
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
    bio: "I am a Computer Science and Engineering (AI & ML) undergraduate at REVA University, Bengaluru, focused on building practical software solutions and strengthening my foundations in algorithms, Python, and data analysis. I enjoy rapid prototyping and collaborative problem-solving—most recently working with my team in a 36-hour hackathon to build a connected healthcare platform from concept to working prototype. Beyond engineering, I also explore filmmaking, cinematography, and photography—studying how framing, movement, and perspective tell stories visually.",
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
    currentlyExploring: [
      {
        index: "01",
        area: "Algorithms & Python",
        status: "Active Practice",
        detail:
          "Applying recursion, trees, graphs, and time-complexity trade-offs in Python problem-solving.",
      },
      {
        index: "02",
        area: "Applied AI & ML",
        status: "Coursework & Labs",
        detail:
          "Building data analysis, visualization, and machine learning foundations at REVA University.",
      },
      {
        index: "03",
        area: "Full-Stack Architecture",
        status: "Production Builds",
        detail:
          "Structuring PostgreSQL schemas, Row-Level Security boundaries, and responsive React interfaces.",
      },
    ],
  },

  skills: {
    heading: "Skills",
    lead: "Technical Foundations & Focus Areas",
    groups: [
      {
        category: "Programming",
        items: ["Python", "JavaScript"],
        evidence:
          "Python for coursework, algorithmic problem-solving, data analysis, and hackathon prototyping; JavaScript across full-stack React web builds.",
      },
      {
        category: "Computer Science",
        items: ["Data Structures & Algorithms"],
        evidence:
          "Completed structured coursework in Python covering arrays, linked lists, trees, sorting, recursion, and complexity analysis.",
      },
      {
        category: "Data & Analytics",
        items: ["Data Analysis (Python)", "Data Visualization (Python)"],
        evidence:
          "Certified by IBM in Data Analysis Using Python and Data Visualization Using Python for exploring and presenting datasets.",
      },
      {
        category: "Full-Stack & Databases",
        items: ["React.js", "Supabase", "PostgreSQL"],
        evidence:
          "Used to build BlogDex with real-time feeds, Supabase Auth, Row Level Security (RLS) policies, triggers, and cloud image storage.",
      },
      {
        category: "AI-Assisted Development",
        items: ["IBM Bob"],
        evidence:
          "Applied IBM Bob for idea exploration, coding assistance, debugging, and testing during the 36-hour HackVerse 2.0 hackathon with Team C-JAM.",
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
        categories: ["Full-Stack"],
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
        demoUrl: "https://blog-dex-self.vercel.app/",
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
        architecture: [
          {
            step: "01",
            layer: "Client Interface",
            tech: "React.js · React Router",
            role: "Feeds, Search, Composer & Translation UI",
            detail:
              "Manages client-side routing across For You / Following feeds, real-time notifications, bookmark state, and optimistic UI updates.",
          },
          {
            step: "02",
            layer: "Auth & Policy Gate",
            tech: "Supabase Auth · RLS",
            role: "Session Verification & Row-Level Security",
            detail:
              "Enforces database-level ownership policies so users can only mutate their own posts, profiles, and bookmarks while protecting admin moderation routes.",
          },
          {
            step: "03",
            layer: "Data & Media Layer",
            tech: "PostgreSQL · Triggers · Storage",
            role: "Relational Persistence & Image Buckets",
            detail:
              "Stores normalized posts, comments, tags, and moderation events alongside trigger-driven counters and cloud image attachments.",
          },
          {
            step: "04",
            layer: "Translation Bridge",
            tech: "MyMemory Translation API",
            role: "Inline 80+ Language Post Translation",
            detail:
              "Translates community posts on demand into 80+ target languages directly inside the feed card without leaving the reading context.",
          },
        ],
      },
      {
        id: "lifeline",
        index: "02",
        category: "Hackathon & AI",
        categories: ["AI/ML", "Hackathons"],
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
        architecture: [
          {
            step: "01",
            layer: "Clinical Portal UI",
            tech: "Lifeline-front",
            role: "Facility Access & Patient Lookup Flow",
            detail:
              "Built during the 36-hour HackVerse 2.0 sprint to give authorized clinicians a unified view of patient records across participating facilities.",
          },
          {
            step: "02",
            layer: "Service & Access API",
            tech: "lifeline-backend · Python",
            role: "Cross-Facility Record Routing & Auth Checks",
            detail:
              "Validates authorized medical personnel requests and coordinates structured patient record retrieval without relying on physical paper reports.",
          },
          {
            step: "03",
            layer: "Shared Record Index",
            tech: "Structured Medical Schema",
            role: "Connected Patient History & Reports",
            detail:
              "Consolidates fragmented clinical records into a consistent format accessible across hospital boundaries during critical care.",
          },
          {
            step: "04",
            layer: "AI-Assisted Iteration",
            tech: "IBM Bob Workflow",
            role: "Rapid Prototyping, Debugging & Test Validation",
            detail:
              "Accelerated Team C-JAM's hackathon execution by supporting API integration checks, edge-case debugging, and feature validation under tight time constraints.",
          },
        ],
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
    lead: "Verified Coursework & Credentials",
    items: [
      {
        title: "The Complete Data Structures and Algorithms Course in Python",
        issuer: "Udemy",
        date: "Nov 18, 2026",
        meta: "46.5 total hours · Instructor: Elshad Karimov",
        certificateId: "UC-5d97c69e-d7b5-4933-92a8-06fe00bbcd3c",
        verifyUrl: "https://ude.my/UC-5d97c69e-d7b5-4933-92a8-06fe00bbcd3c",
        previewImageUrl: "/assets/aistudio/Anthony_Joshua_Udemy_Certificate.png",
        fileUrl: "/assets/aistudio/Anthony_Joshua_Udemy_Certificate_66766df4.pdf",
        fileType: "pdf",
      },
      {
        title: "HackVerse 2.0 — Certificate of Participation",
        issuer: "HackVerse 2.0",
        date: "8th–10th August",
        meta: "MAHE · MIT Bengaluru · In collaboration with IBM, Celonis & 1M1B",
        previewImageUrl: "/assets/aistudio/IBM_Hackverse_Certificate_a380f3f6.jpg",
        fileUrl: "/assets/aistudio/IBM_Hackverse_Certificate_a380f3f6.jpg",
        fileType: "image",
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
        details: "8th–10th August · 36-hour hackathon · Team C-JAM",
        summary:
          "Collaborated with teammates from REVA University at Manipal Institute of Technology, Bengaluru (in collaboration with IBM, Celonis, 1M1B, and MITB ACM SIG-Soft) to conceptualize, prototype, and refine Lifeline, an AI-driven healthcare management platform.",
        certificateUrl: "/assets/aistudio/IBM_Hackverse_Certificate_a380f3f6.jpg",
        certificateAlt:
          "Certificate of Participation awarded to Anthony Joshua L for HackVerse 2.0 at MIT Bengaluru in collaboration with IBM, Celonis, and 1M1B",
      },
    ],
  },

  beyondTheCode: {
    kicker: "Drawn to Cinema",
    headline: "Beyond the Code.",
    subheadline: "Behind the Frame.",
    tagline:
      "Technology builds the way I think. Filmmaking shapes the way I see.",
    subtitle:
      "A creative interest in cinematography, photography, film direction and the art of visual storytelling.",
    narrative:
      "I find myself equally drawn to the technical and artistic sides of filmmaking. Cinematography, photography, and visual storytelling have become important creative pursuits alongside my work in software—from experimenting with camera angles, composition, and foreground-to-background depth to studying camera operation, movement, gimbal stabilization, and continuity. My curiosity goes beyond capturing an interesting frame to understanding why a shot works, what it communicates emotionally, and how visual choices serve a story—shaping a long-term ambition to grow into a skilled filmmaker and director.",
    summaryFacts: [
      {
        label: "Creative Focus",
        value: "Cinematography, Photography & Film Direction",
      },
      {
        label: "Visual Craft",
        value: "Framing, Camera Angles & Layered Depth",
      },
      {
        label: "Long-Term Ambition",
        value: "Technical & Creative Direction",
      },
    ],
    explorations: [
      {
        id: "composition",
        index: "01",
        lensSpec: "35mm f/1.8",
        title: "Composition, Angles & Depth",
        summary:
          "Exploring how deliberate framing, unconventional camera perspectives, and foreground, middle-ground, and background layering add visual depth and transform ordinary scenes.",
        focusPoints: [
          "Camera composition & framing",
          "Foreground, middle-ground & background layering",
          "Unconventional angles & visual depth",
        ],
      },
      {
        id: "motion",
        index: "02",
        lensSpec: "24mm f/2.8",
        title: "Camera Operation & Motion",
        summary:
          "Studying how camera placement, positioning, controlled tracking movements, and stabilization or gimbal techniques shape scene pacing and physical perspective.",
        focusPoints: [
          "Camera operation & positioning",
          "Camera movements & tracking",
          "Stabilization & gimbal techniques",
        ],
      },
      {
        id: "storytelling",
        index: "03",
        lensSpec: "50mm f/1.4",
        title: "Candid & Visual Storytelling",
        summary:
          "Looking past surface visuals to understand why a specific frame works, what emotion it conveys, and how candid observation and shot planning keep a story grounded.",
        focusPoints: [
          "Candid photography",
          "Shot planning & visual continuity",
          "Intentional visual storytelling",
        ],
      },
      {
        id: "direction",
        index: "04",
        lensSpec: "85mm f/1.8",
        title: "Post-Production & Film Direction",
        summary:
          "Building an end-to-end understanding of filmmaking across video editing, post-production rhythm, and the technical and creative decisions behind film direction.",
        focusPoints: [
          "Video editing & post-production",
          "Cut rhythm & scene continuity",
          "Film direction craft",
        ],
      },
    ],
    storyboard: {
      title: "Sample Shot Planning Breakdown",
      sequenceName: "Sequence 01 · Morning Departure",
      totalDuration: "18s",
      shots: [
        {
          id: "shot-01",
          index: "01",
          shortLabel: "Establishing",
          shotType: "Wide Establishing Frame",
          lensSpec: "24mm f/2.8",
          movement: "Locked Tripod",
          duration: "4s",
          timecode: "00:00 – 00:04",
          widthWeight: 22,
          intent:
            "Use architectural doorway edges in the foreground to frame the lit corridor mid-ground and establish spatial scale before movement begins.",
          continuity: "Natural key light enters from frame-left; ambient stillness holds.",
        },
        {
          id: "shot-02",
          index: "02",
          shortLabel: "Tracking",
          shotType: "Low-Angle Gimbal Push",
          lensSpec: "35mm f/1.8",
          movement: "Gimbal Tracking Arc",
          duration: "6s",
          timecode: "00:04 – 00:10",
          widthWeight: 34,
          intent:
            "Follow at waist height with subtle forward momentum, anchoring the subject on the left third while background depth glides smoothly past.",
          continuity: "Matches screen-right travel vector from Shot 01 on the cut.",
        },
        {
          id: "shot-03",
          index: "03",
          shortLabel: "Detail Cut",
          shotType: "Shallow Focus Cutaway",
          lensSpec: "50mm f/1.4",
          movement: "Controlled Handheld",
          duration: "3s",
          timecode: "00:10 – 00:13",
          widthWeight: 18,
          intent:
            "Isolate a candid hand gesture and window highlight at wide aperture, compressing pacing and creating an emotional beat between wide moves.",
          continuity: "Audio tail bridges cleanly across the cut into the final beat.",
        },
        {
          id: "shot-04",
          index: "04",
          shortLabel: "Silhouette",
          shotType: "Telephoto Exit Frame",
          lensSpec: "85mm f/1.8",
          movement: "Static Hold",
          duration: "5s",
          timecode: "00:13 – 00:18",
          widthWeight: 26,
          intent:
            "Compress background layers at 85mm and hold the empty corridor for two full beats after exit so the scene resolves with quiet restraint.",
          continuity: "Preserves frame-left light direction for sequence closure.",
        },
      ],
    },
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
