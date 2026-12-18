export interface SocialLink {
  name: string;
  url: string;
  icon: string;
  usernamePlaceholder?: string;
  isAvailable: boolean;
}

export interface CodingProfile {
  platform: string;
  url: string;
  handlePlaceholder: string;
  statusBadge: string;
  description: string;
  icon: string;
}

export interface SkillItem {
  name: string;
  category: 'Programming' | 'Frontend' | 'Backend' | 'Computer Science' | 'Tools' | 'AI & ML';
  level: 'Core Foundation' | 'Active Practice' | 'Academic Specialization' | 'Developing & Exploring';
  highlight?: boolean;
}

export interface ProjectDetail {
  id: string;
  title: string;
  category: string;
  team: string;
  liveUrl?: string;
  githubUrl?: string;
  tagline: string;
  description: string;
  featured: boolean;
  problemStatement: string;
  proposedSolution: string;
  keyFeatures: string[];
  techStack: string[];
  architectureOverview: string;
  myContribution: string; // Editable by user
  badge: string;
}

export interface FutureProject {
  id: string;
  title: string;
  status: 'In Ideation' | 'Architecture Stage' | 'Upcoming';
  concept: string;
  intendedTech: string[];
  plannedFocus: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  department: string;
  type: string;
  location: string;
  duration: string; // Editable
  highlights: string[];
  description: string;
  note: string;
}

export interface ExtracurricularItem {
  id: string;
  title: string;
  subTitle: string;
  organization: string;
  type: 'Leadership' | 'Hackathon';
  badge: string;
  description: string;
  highlights: string[];
  confirmedDetails: string;
}

export interface EducationItem {
  degree: string;
  specialization: string;
  institution: string;
  location: string;
  currentYear: string;
  cgpa: string;
  cgpaNote: string;
  duration: string;
  keyCoursework: string[];
  semesters: {
    semester: string;
    focus: string;
    status: 'Completed' | 'In Progress' | 'Upcoming';
  }[];
}

export interface LearningGoal {
  id: number;
  title: string;
  focusArea: string;
  description: string;
}

export interface PortfolioData {
  personal: {
    fullName: string;
    firstName: string;
    roleHeadline: string;
    supportingHeadline: string;
    location: string;
    university: string;
    academicYear: string;
    cgpa: string;
    summary: string;
    avatarPlaceholder: string;
    identityTags: string[];
    statusBadge: string;
    resumeUrl: string; // Replace with actual resume PDF path or link
  };
  about: {
    sectionTitle: string;
    leadBio: string;
    paragraphs: string[];
    coreValues: { title: string; desc: string; icon: string }[];
  };
  skills: SkillItem[];
  dsaJourney: {
    totalProblemsCount: number;
    countNote: string;
    languages: string[];
    coreTopics: string[];
    platforms: string[];
    philosophy: string;
  };
  projects: ProjectDetail[];
  futureProjects: FutureProject[];
  experience: ExperienceItem[];
  activities: ExtracurricularItem[];
  education: EducationItem;
  codingProfiles: CodingProfile[];
  learningPriorities: LearningGoal[];
  contact: {
    heading: string;
    subheading: string;
    emailPlaceholder: string;
    locationText: string;
    responsePromise: string;
  };
  socialLinks: {
    github: string;
    linkedin: string;
    twitter?: string;
  };
}

export const portfolioData: PortfolioData = {
  personal: {
    fullName: "Pasala Rakesh Kumar",
    firstName: "Rakesh",
    roleHeadline: "Hey, I'm Rakesh Kumar.",
    supportingHeadline: "Turning ideas into intelligent digital experiences.",
    location: "Vadodara, Gujarat, India",
    university: "Parul University, Gujarat, India",
    academicYear: "Third Year (B.Tech)",
    cgpa: "8.7",
    summary:
      "I'm a Computer Science Engineering student specializing in AI & ML, passionate about software engineering, problem-solving and building practical technology solutions.",
    avatarPlaceholder: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=800",
    identityTags: ["AI/ML Enthusiast", "Software Developer", "Problem Solver"],
    statusBadge: "Available for Software & AI/ML Internships",
    resumeUrl: "#resume-preview", // Opens built-in interactive preview modal or replace with your PDF file in /public/resume.pdf
  },

  about: {
    sectionTitle: "The Person Behind the Code.",
    leadBio:
      "I'm Pasala Rakesh Kumar, a third-year B.Tech Computer Science and Engineering student specializing in Artificial Intelligence and Machine Learning at Parul University.",
    paragraphs: [
      "My journey in technology is driven by curiosity, continuous learning and the desire to solve practical problems.",
      "I am particularly interested in software engineering, Java development, backend systems, data structures and algorithms, and artificial intelligence.",
      "Rather than limiting myself to theoretical knowledge, I enjoy working on practical projects, exploring new technologies and improving my problem-solving abilities.",
      "My goal is to grow into an engineer who builds meaningful, reliable and impactful technology.",
    ],
    coreValues: [
      {
        title: "Engineering Fundamentals",
        desc: "Prioritizing strong basics in DSA, OOP, DBMS and OS over superficial buzzwords.",
        icon: "Cpu",
      },
      {
        title: "Practical Execution",
        desc: "Transforming concepts into deployable, user-oriented applications and prototypes.",
        icon: "Hammer",
      },
      {
        title: "Disciplined Growth",
        desc: "Consistent problem solving and proactive teamwork cultivated through NCC and hackathons.",
        icon: "Compass",
      },
    ],
  },

  skills: [
    // Programming
    { name: "Java", category: "Programming", level: "Core Foundation", highlight: true },
    { name: "Python", category: "Programming", level: "Core Foundation", highlight: true },

    // Frontend
    { name: "HTML5", category: "Frontend", level: "Core Foundation" },
    { name: "CSS3 / Modern Styling", category: "Frontend", level: "Core Foundation" },
    { name: "JavaScript (ES6+)", category: "Frontend", level: "Active Practice", highlight: true },

    // Backend
    { name: "REST API Concepts", category: "Backend", level: "Active Practice", highlight: true },
    { name: "Backend Fundamentals", category: "Backend", level: "Active Practice" },
    { name: "Authentication Concepts", category: "Backend", level: "Active Practice" },

    // Computer Science Fundamentals
    { name: "Data Structures & Algorithms", category: "Computer Science", level: "Active Practice", highlight: true },
    { name: "Object-Oriented Programming (OOP)", category: "Computer Science", level: "Core Foundation", highlight: true },
    { name: "DBMS & SQL Fundamentals", category: "Computer Science", level: "Core Foundation" },
    { name: "Operating Systems Basics", category: "Computer Science", level: "Core Foundation" },
    { name: "Software Engineering Principles", category: "Computer Science", level: "Core Foundation" },

    // Tools
    { name: "Git", category: "Tools", level: "Core Foundation", highlight: true },
    { name: "GitHub", category: "Tools", level: "Core Foundation", highlight: true },
    { name: "VS Code", category: "Tools", level: "Core Foundation" },

    // AI & ML
    { name: "AI & ML Academic Specialization", category: "AI & ML", level: "Academic Specialization", highlight: true },
    { name: "Python for Data/ML Fundamentals", category: "AI & ML", level: "Academic Specialization" },
    { name: "Practical ML Knowledge (In Progress)", category: "AI & ML", level: "Developing & Exploring", highlight: true },
  ],

  dsaJourney: {
    totalProblemsCount: 50,
    countNote: "Approximately 50 previously reported DSA practice problems solved across structured topics.",
    languages: ["Java", "Python"],
    coreTopics: [
      "Arrays & String Manipulation",
      "Hashing & Hash Maps",
      "Two Pointers & Sliding Window",
      "Linked Lists & Node Operations",
      "Searching & Sorting Algorithms",
      "Basic Recursion & Mathematical Problem Solving",
    ],
    platforms: ["LeetCode", "HackerRank", "GeeksforGeeks"],
    philosophy:
      "Focusing on foundational problem decomposition, algorithmic time-complexity evaluation, and robust edge-case handling rather than vanity problem counts.",
  },

  projects: [
    {
      id: "finder-ai",
      title: "Finder AI",
      category: "AI-Assisted Lost & Found Platform",
      team: "NEXORA",
      liveUrl: "https://finder-ai.onrender.com",
      githubUrl: "https://github.com/your-username/finder-ai", // Editable placeholder
      tagline: "Connecting people with their lost belongings through an organized digital ecosystem.",
      description:
        "Finder AI is a Lost and Found platform designed to simplify the process of reporting, discovering and recovering lost belongings. The platform aims to connect people who have lost their belongings with people who have found them through an organized digital system.",
      featured: true,
      badge: "SIH Hackathon Project",
      problemStatement:
        "Traditional lost-and-found processes in colleges, public venues, and communities rely on chaotic physical noticeboards or unorganized messaging groups where items are rarely matched or recovered in a timely manner.",
      proposedSolution:
        "A centralized, structured digital platform that streamlines item reporting, categorical categorization, searchable listing directory, and secure verification between rightful owners and finders.",
      keyFeatures: [
        "Lost item reporting with categorical metadata and timestamps",
        "Found item reporting with verifiable pickup details",
        "Item discovery catalog with filtering and search",
        "User authentication and profile identity management",
        "Backend integration with structured database records",
        "REST API conceptual architecture for modular client-server communication",
        "Intuitive, mobile-responsive user interface",
        "Standardized digital lost-and-found workflow for institutions",
      ],
      techStack: [
        "React",
        "JavaScript",
        "REST API Concepts",
        "Backend Services",
        "Authentication",
        "Render Cloud",
      ],
      architectureOverview:
        "Client frontend interfaces with backend REST endpoints for user authentication, multi-part form submissions for lost/found items, and structured item querying with status lifecycle tracking.",
      myContribution:
        "Collaborated as a core team member in Team NEXORA. Contributed to conceptualizing user workflows, UI structuring, frontend-to-backend communication flow, and presenting the working prototype during the Smart India Hackathon.",
    },
  ],

  futureProjects: [
    {
      id: "fp-1",
      title: "AI-Powered Academic & Campus Assistant",
      status: "Architecture Stage",
      concept:
        "An intelligent campus query resolver leveraging NLP/LLM retrieval to assist students with schedule inquiries, syllabus references, and university notices.",
      intendedTech: ["Python", "FastAPI / Java Spring", "Vector Database", "React"],
      plannedFocus: "Practical application of AI/ML concepts alongside robust backend service design.",
    },
    {
      id: "fp-2",
      title: "Algorithmic Code Visualizer & Sandbox",
      status: "In Ideation",
      concept:
        "An interactive visualization tool to step through fundamental data structures (Trees, Graphs, Sorting passes) to reinforce algorithmic thinking.",
      intendedTech: ["TypeScript", "React", "Canvas / SVG", "Data Structures"],
      plannedFocus: "Bridging algorithmic theory with high-performance interactive UI.",
    },
    {
      id: "fp-3",
      title: "Secure Verification & Asset Tracking System",
      status: "Upcoming",
      concept:
        "Extending the principles of item accountability into an automated verification workflow with secure cryptographic tokens.",
      intendedTech: ["Java", "Spring Boot", "PostgreSQL", "JWT Auth"],
      plannedFocus: "Enterprise-grade OOP architectures and relational database modeling.",
    },
  ],

  experience: [
    {
      id: "exp-admin-intern",
      role: "Administrative Internship",
      organization: "Parul University",
      department: "Doctoral Studies and Research",
      type: "Institutional Internship",
      location: "Vadodara, Gujarat",
      duration: "Academic Period (Editable / Customizable)",
      highlights: [
        "Gained valuable exposure to institutional administrative operations and formal workflows.",
        "Coordinated document management and procedural communication within the Doctoral Studies division.",
        "Strengthened organizational responsibility, professional punctuality, and workplace etiquette.",
        "Experienced how structured institutional recordkeeping operates at scale.",
      ],
      description:
        "Engaged in administrative exposure and coordination tasks at the Doctoral Studies and Research department of Parul University, navigating real-world documentation, professional communication, and operational workflows.",
      note: "Responsibilities and specific tenure dates can be updated as needed in portfolioData.ts.",
    },
  ],

  activities: [
    {
      id: "act-ncc",
      title: "National Cadet Corps (NCC)",
      subTitle: "Cadet Involvement & Training",
      organization: "Parul University NCC Unit",
      type: "Leadership",
      badge: "Discipline & Leadership",
      description:
        "Active involvement in NCC activities at Parul University, fostering high standards of personal discipline, physical endurance, crisis management, and collaborative teamwork.",
      highlights: [
        "Rigorous participation in drill, parade, and institutional NCC activities.",
        "Instilled strong core values of time management, mental resilience, and accountability.",
        "Developed team coordination abilities through squad exercises and community service drives.",
      ],
      confirmedDetails: "Confirmed participation in university NCC training programs and activities.",
    },
    {
      id: "act-sih",
      title: "Smart India Hackathon (SIH)",
      subTitle: "Project Presentation & Innovation Pitch",
      organization: "Team NEXORA",
      type: "Hackathon",
      badge: "National Hackathon",
      description:
        "Collaborated with Team NEXORA to formulate, build, and present the Finder AI project, pitching practical technology-based solutions to real-world community challenges.",
      highlights: [
        "Rapid problem identification and iterative solution architecture within team constraints.",
        "Demonstrated working prototype under live evaluation conditions.",
        "Honed technical communication, slide presentation, and live demonstration pitching skills.",
      ],
      confirmedDetails: "Participation confirmed for project Finder AI under Team NEXORA.",
    },
  ],

  education: {
    degree: "Bachelor of Technology (B.Tech)",
    specialization: "Computer Science and Engineering – Artificial Intelligence and Machine Learning",
    institution: "Parul University",
    location: "Vadodara, Gujarat, India",
    currentYear: "Third Year (Pursuing)",
    cgpa: "8.7",
    cgpaNote: "Previously reported cumulative grade point average (editable).",
    duration: "2022 – 2026 (Expected)",
    keyCoursework: [
      "Data Structures & Algorithms",
      "Object-Oriented Programming (Java)",
      "Database Management Systems (DBMS)",
      "Operating Systems",
      "Artificial Intelligence Fundamentals",
      "Machine Learning Foundations",
      "Discrete Mathematics",
      "Software Engineering",
    ],
    semesters: [
      { semester: "Year 1 (Sem 1 & 2)", focus: "Engineering Foundations, Mathematics & C/C++ Basics", status: "Completed" },
      { semester: "Year 2 (Sem 3 & 4)", focus: "Core CS, Data Structures, OOP (Java), DBMS & OS", status: "Completed" },
      { semester: "Year 3 (Sem 5 & 6)", focus: "AI & ML Specialization, Advanced Algorithms, Web Dev", status: "In Progress" },
      { semester: "Year 4 (Sem 7 & 8)", focus: "Capstone Engineering Project & Industry Internship", status: "Upcoming" },
    ],
  },

  codingProfiles: [
    {
      platform: "GitHub",
      url: "https://github.com/your-github-username",
      handlePlaceholder: "@rakesh-kumar (Add your handle)",
      statusBadge: "Repositories & Code",
      description: "Code repositories, project source code, and version-controlled experiments.",
      icon: "Github",
    },
    {
      platform: "LeetCode",
      url: "https://leetcode.com/u/your-leetcode-username",
      handlePlaceholder: "LeetCode Profile (Add your handle)",
      statusBadge: "DSA Practice",
      description: "Algorithmic problem-solving in Java and Python focusing on fundamental patterns.",
      icon: "Code2",
    },
    {
      platform: "HackerRank",
      url: "https://www.hackerrank.com/your-hackerrank-username",
      handlePlaceholder: "HackerRank Profile (Add your handle)",
      statusBadge: "Logic & Problem Solving",
      description: "Language proficiency and foundational competitive programming challenges.",
      icon: "Terminal",
    },
    {
      platform: "GeeksforGeeks",
      url: "https://www.geeksforgeeks.org/user/your-gfg-username",
      handlePlaceholder: "GFG Profile (Add your handle)",
      statusBadge: "Core CS & DSA",
      description: "Data structures, standard interview questions, and core CS concept revision.",
      icon: "BookOpen",
    },
    {
      platform: "LinkedIn",
      url: "https://www.linkedin.com/in/your-linkedin-username",
      handlePlaceholder: "Pasala Rakesh Kumar on LinkedIn",
      statusBadge: "Professional Network",
      description: "Connecting with engineering peers, recruiters, and tech leaders.",
      icon: "Linkedin",
    },
  ],

  learningPriorities: [
    {
      id: 1,
      title: "Strengthening Java and Python",
      focusArea: "Language Mastery",
      description: "Deepening language internals, memory models, multithreading basics, and idiomatic clean-code patterns.",
    },
    {
      id: 2,
      title: "Improving DSA and Problem-Solving",
      focusArea: "Algorithmic Foundations",
      description: "Mastering trees, graphs, dynamic programming, and systematic algorithmic decomposition through daily practice.",
    },
    {
      id: 3,
      title: "Building Full-Stack Development Skills",
      focusArea: "Web Systems",
      description: "Connecting frontend modern UI libraries with resilient backend service architectures and relational persistence.",
    },
    {
      id: 4,
      title: "Learning Backend Engineering & REST APIs",
      focusArea: "System Architecture",
      description: "Designing structured RESTful contracts, authentication mechanisms, middleware, and database indexing.",
    },
    {
      id: 5,
      title: "Developing Practical AI/ML Knowledge",
      focusArea: "Applied Machine Learning",
      description: "Transitioning theoretical concepts into applied models, data pipelines, and API-integrated intelligent features.",
    },
    {
      id: 6,
      title: "Building Deployable Real-World Projects",
      focusArea: "Software Craftsmanship",
      description: "Shipping production-grade, containerized, and publicly hosted tools that solve verifiable community problems.",
    },
    {
      id: 7,
      title: "Preparing for Software & AI/ML Placements",
      focusArea: "Career Readiness",
      description: "Conducting mock technical rounds, refining behavioral storytelling, and reviewing core CS fundamentals.",
    },
  ],

  contact: {
    heading: "Let's Connect and Build Something Meaningful.",
    subheading:
      "I am actively seeking software engineering and AI/ML internship opportunities for 2025/2026. Whether you have an opportunity, project collaboration, or advice, I would love to hear from you.",
    emailPlaceholder: "rakesh.kumar.placeholder@example.com", // Replace with real email in portfolioData.ts
    locationText: "Vadodara, Gujarat, India (Open to Relocation & Remote)",
    responsePromise: "Committed to prompt, professional responses within 24 hours.",
  },

  socialLinks: {
    github: "https://github.com/your-github-username",
    linkedin: "https://www.linkedin.com/in/your-linkedin-username",
  },
};
