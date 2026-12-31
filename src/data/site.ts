export type ProjectCategory =
  | "All"
  | "AI/ML & Vision"
  | "Software Engineering"
  | "Research & NLP"
  | "Data Analytics";

export interface ProjectItem {
  id: string;
  slug: string;
  index: string;
  title: string;
  subtitle: string;
  shortDescription: string;
  category: Exclude<ProjectCategory, "All">;
  tags: string[];
  yearLabel: string;
  status: string;
  /** Conceptual diagram variant rendered in place of unverified screenshots */
  plateVariant:
    | "tactiq"
    | "tryyonyou"
    | "news-bias"
    | "plagiarism"
    | "mental-health"
    | "partner-dashboard";
  problem: string;
  contribution: string;
  implementationNotes: string[];
  technicalDecisionsPlaceholder: string;
  technologies: string[];
  /** Replace null with real GitHub repository URL before deploying */
  githubUrl: string | null;
  githubNote: string;
  /** Replace null with live deployment URL if publicly accessible */
  liveUrl: string | null;
  liveNote: string;
  /** Replace with actual screenshot/video paths under /public/projects/ when added */
  mediaNote: string;
  featured?: boolean;
  internalResearchLink?: boolean;
}

export interface ExperienceEntry {
  id: string;
  index: string;
  organization: string;
  role: string;
  duration: string;
  isDurationPlaceholder: boolean;
  type: string;
  summary: string;
  responsibilities: string[];
  technologies: string[];
}

export interface AchievementEntry {
  id: string;
  index: string;
  title: string;
  label: string;
  category: string;
  yearOrTerm: string;
  description: string;
  evidenceUrl: string | null;
  evidenceNote: string;
  relatedHref?: string;
}

export interface SkillGroup {
  id: string;
  code: string;
  title: string;
  note: string;
  items: string[];
}

/**
 * Single source of truth for Sparshi Nirwan's portfolio.
 * Replace `null` links and `[Editable placeholder: ...]` fields with your
 * verified CV details before deploying to production.
 */
export const siteConfig = {
  name: "Sparshi Nirwan",
  monogram: "SN.",
  roleShort: "AI & Data Science Undergraduate",
  siteUrl: "https://sparshinirwan.com",
  location: "New Delhi, India",
  availability: {
    label: "Open to internships & research collaborations",
    active: true,
    note: "Editable in src/data/site.ts",
  },
  hero: {
    heading: "Hi, I'm",
    headingEmphasis: "Sparshi.",
    statement:
      "I build things at the intersection of AI, technology and ideas.",
    academicLine:
      "B.Tech in Artificial Intelligence & Data Science · Vivekananda Institute of Professional Studies, GGSIPU",
    portraitVideo: "/videos/sparshi-portrait.mp4",
    portraitPoster: "/videos/sparshi-portrait-poster.jpg",
    portraitCaptionLeft: "FIG. 01 — PORTRAIT",
    portraitCaptionRight: "NEW DELHI · STUDIO LOOP",
  },
  about: {
    pullQuote:
      "Curiosity starts the question. Engineering and research turn it into something that actually works.",
    paragraphs: [
      "I am pursuing a B.Tech in Artificial Intelligence and Data Science at Vivekananda Institute of Professional Studies (VIPS Technical Campus), Guru Gobind Singh Indraprastha University, New Delhi, with expected graduation in 2027.",
      "My work sits across artificial intelligence, computer vision, natural language processing, software engineering, and data science. I enjoy taking ideas from early experimentation and literature reading all the way into working applications and structured research.",
      "Whether analyzing football match footage with YOLO and OpenCV, studying how conversational AI can support mental health, or building full-stack enterprise workflows in Next.js and Supabase, I value clear problem framing, grounded engineering decisions, and honest iteration.",
    ],
    facts: [
      { label: "Institution", value: "VIPS Technical Campus, GGSIPU" },
      { label: "Location", value: "New Delhi, India" },
      {
        label: "Degree",
        value: "B.Tech — Artificial Intelligence & Data Science",
      },
      { label: "Expected Graduation", value: "2027" },
      {
        label: "Academic Highlight",
        value: "Semester V Department Topper · GPA 9.96",
      },
      {
        label: "Core Interests",
        value: "AI/ML · Computer Vision · Software Engineering · Research",
      },
    ],
    approach: [
      {
        step: "01",
        title: "Frame the real problem",
        detail:
          "Start by defining what question matters, who encounters the friction, and what constraints actually shape the solution.",
      },
      {
        step: "02",
        title: "Experiment honestly",
        detail:
          "Test hypotheses, read primary research, inspect edge cases, and keep evaluation grounded in verifiable behavior.",
      },
      {
        step: "03",
        title: "Ship usable software",
        detail:
          "Bridge models and notebooks into interfaces, pipelines, and tools that people can actually inspect and use.",
      },
    ],
  },
  contact: {
    heading: "Have something interesting in mind?",
    subheading:
      "I'm always interested in building, learning and exploring new ideas.",
    /** Replace null with your real email address (e.g. "name@domain.com") */
    email: null as string | null,
    emailPlaceholder: "Add email in src/data/site.ts",
    /** Replace null with your actual GitHub profile URL */
    githubUrl: null as string | null,
    githubLabel: "GitHub",
    /** Replace null with your actual LinkedIn profile URL */
    linkedinUrl: null as string | null,
    linkedinLabel: "LinkedIn",
    cvPath: "/resume.pdf",
    cvDownloadName: "Sparshi_Nirwan_CV.pdf",
    cvNote: "Replace /public/resume.pdf with your latest exported CV at any time.",
  },
  navigation: [
    { id: "home", label: "Home" },
    { id: "about", label: "About" },
    { id: "work", label: "Work" },
    { id: "research", label: "Research" },
    { id: "achievements", label: "Achievements" },
    { id: "contact", label: "Contact" },
  ],
};

export const skillGroups: SkillGroup[] = [
  {
    id: "languages",
    code: "01",
    title: "Programming Languages",
    note: "Core languages for algorithms, scripting, backend logic, and queries",
    items: ["Python", "Java", "C++", "JavaScript", "SQL"],
  },
  {
    id: "ai-ml",
    code: "02",
    title: "AI & Machine Learning",
    note: "Modeling, vision, natural language processing, and data analysis",
    items: [
      "Machine Learning",
      "Computer Vision",
      "Natural Language Processing",
      "YOLO",
      "OpenCV",
      "Scikit-learn",
      "Pandas",
      "NumPy",
    ],
  },
  {
    id: "frameworks",
    code: "03",
    title: "Frameworks & Libraries",
    note: "Web interfaces, application services, and API engineering",
    items: ["Next.js", "React", "Flask", "Node.js", "Express.js", "HTML", "CSS"],
  },
  {
    id: "databases",
    code: "04",
    title: "Databases",
    note: "Relational storage, schema modeling, and backend data access",
    items: ["MySQL", "SQLite", "Sequelize", "Supabase"],
  },
  {
    id: "tools",
    code: "05",
    title: "Developer Tools",
    note: "Version control, experimentation notebooks, and analytics workflows",
    items: ["Git", "GitHub", "Jupyter", "Power BI", "Excel"],
  },
  {
    id: "other",
    code: "06",
    title: "Enterprise & Platform Skills",
    note: "CRM customization, automation flows, and API integrations",
    items: ["Salesforce Lightning", "Screen Flow", "Apex", "SOQL", "REST APIs"],
  },
];

export const projectCategories: ProjectCategory[] = [
  "All",
  "AI/ML & Vision",
  "Software Engineering",
  "Research & NLP",
  "Data Analytics",
];

export const projects: ProjectItem[] = [
  {
    id: "tactiq",
    slug: "tactiq",
    index: "01",
    title: "TACTIQ",
    subtitle: "AI-Powered Football Tactical Analysis",
    shortDescription:
      "Computer vision pipeline exploring football tactical analysis using YOLO object detection and OpenCV video processing.",
    category: "AI/ML & Vision",
    tags: ["Computer Vision", "YOLO", "OpenCV"],
    yearLabel: "Computer Vision Build",
    status: "Technical Project",
    plateVariant: "tactiq",
    featured: true,
    problem:
      "Match footage contains dense spatial movement across players, referees, and the ball that is difficult to inspect manually when studying positioning and tactical structure.",
    contribution:
      "Built the computer vision workflow combining YOLO-based detection with OpenCV frame processing to visualize tactical cues directly on football video streams. Update this note with specific personal modules from your CV/repository.",
    implementationNotes: [
      "Frame-by-frame video ingestion and preprocessing handled through OpenCV.",
      "Object detection workflow powered by YOLO for identifying key on-pitch entities.",
      "Overlay rendering designed to make spatial positioning readable during analysis.",
      "Exact model variant, tracker choice, and dataset notes can be finalized from the source repository.",
    ],
    technicalDecisionsPlaceholder:
      "Placeholder: Add exact YOLO model version, tracking algorithm, pitch homography notes, and runtime observations directly from your repository README.",
    technologies: ["Python", "YOLO", "OpenCV", "Computer Vision"],
    githubUrl: null,
    githubNote: "Add TACTIQ GitHub repository URL in src/data/site.ts",
    liveUrl: null,
    liveNote: "Add demo video or live link if available",
    mediaNote:
      "Conceptual tactical schematic shown — replace with real TACTIQ screenshots or match-overlay demo clips once uploaded to /public/projects/tactiq/.",
  },
  {
    id: "tryyonyou",
    slug: "tryyonyou",
    index: "02",
    title: "TRYYONYOU",
    subtitle: "AI Virtual Try-On & FashionTech SaaS",
    shortDescription:
      "AI-powered virtual try-on and FashionTech SaaS platform bridging computer vision workflows with a modern Next.js web application.",
    category: "AI/ML & Vision",
    tags: ["Next.js", "AI/ML", "Computer Vision"],
    yearLabel: "Product Build",
    status: "Active Development",
    plateVariant: "tryyonyou",
    problem:
      "Online apparel browsing lacks tactile preview, creating friction between digital storefronts and real-world fit or styling imagination.",
    contribution:
      "Designed and engineered the FashionTech SaaS direction combining a Next.js web experience with AI/ML and computer vision virtual try-on workflows.",
    implementationNotes: [
      "Web application layer structured around Next.js for responsive browsing and interactive flows.",
      "Explores computer vision inference integration tailored to apparel try-on experiences.",
      "Architecture keeps frontend interaction cleanly decoupled from model-serving steps.",
    ],
    technicalDecisionsPlaceholder:
      "Placeholder: Document exact virtual try-on model pipeline, storage setup, and deployment architecture in src/data/site.ts.",
    technologies: ["Next.js", "AI/ML", "Computer Vision", "TypeScript"],
    githubUrl: null,
    githubNote: "Add TRYYONYOU GitHub repository URL in src/data/site.ts",
    liveUrl: null,
    liveNote: "Add live URL when publicly deployed",
    mediaNote:
      "Conceptual architecture diagram shown — add real product screenshots under /public/projects/tryyonyou/ when ready.",
  },
  {
    id: "ai-news-aggregator",
    slug: "ai-news-aggregator-bias-detection",
    index: "03",
    title: "AI News Aggregator with Bias Detection",
    subtitle: "Comparative News Analysis & NLP",
    shortDescription:
      "Python-based news aggregation and NLP workflow examining potential framing and bias patterns across news coverage.",
    category: "Data Analytics",
    tags: ["Python", "NLP", "Data Analysis"],
    yearLabel: "NLP & Analytics",
    status: "Project Build",
    plateVariant: "news-bias",
    problem:
      "Reading single-source headlines in isolation obscures how different outlets frame identical events through word choice, tone, and emphasis.",
    contribution:
      "Built the aggregation and analysis pipeline using Python, NLP, and data analysis tools to organize coverage and surface potential bias indicators.",
    implementationNotes: [
      "Collects and normalizes article text across multiple news sources for structured comparison.",
      "Applies NLP preprocessing and analysis routines to examine potential framing signals.",
      "No synthetic accuracy percentages or unverified dataset claims are displayed.",
    ],
    technicalDecisionsPlaceholder:
      "Placeholder: Specify exact news APIs/feeds, NLP model or scoring method, and sample qualitative outputs from the repository.",
    technologies: ["Python", "NLP", "Data Analysis", "Pandas"],
    githubUrl: null,
    githubNote: "Add repository URL in src/data/site.ts",
    liveUrl: null,
    liveNote: "Add live demo URL if hosted",
    mediaNote:
      "Conceptual multi-source analysis diagram shown — replace with real app screenshots once added.",
  },
  {
    id: "ai-plagiarism-checker",
    slug: "ai-plagiarism-checker",
    index: "04",
    title: "AI Plagiarism Checker",
    subtitle: "Automated Text Similarity Detection",
    shortDescription:
      "Academic engineering project focused on automated plagiarism and text similarity detection using Python and natural language processing.",
    category: "Research & NLP",
    tags: ["Python", "NLP", "Text Processing"],
    yearLabel: "Academic Project",
    status: "Academic Build",
    plateVariant: "plagiarism",
    problem:
      "Manual review of academic writing for textual overlap is slow and inconsistent when comparing longer submissions across multiple reference passages.",
    contribution:
      "Developed the text-processing and similarity comparison workflow as an academic AI/NLP project.",
    implementationNotes: [
      "Preprocesses submitted documents to normalize formatting prior to similarity comparison.",
      "Computes overlap signals using Python-based NLP and text-processing techniques.",
      "Structured to present readable comparison outputs rather than opaque verdicts.",
    ],
    technicalDecisionsPlaceholder:
      "Placeholder: Add exact vectorization/embedding similarity method, preprocessing steps, and test cases from your academic submission.",
    technologies: ["Python", "NLP", "Text Processing", "Scikit-learn"],
    githubUrl: null,
    githubNote: "Add repository URL in src/data/site.ts",
    liveUrl: null,
    liveNote: "Add live demo URL if available",
    mediaNote:
      "Conceptual text-comparison diagram shown — replace with real UI screenshots once available.",
  },
  {
    id: "mental-health-chatbot-research",
    slug: "ai-mental-health-chatbot-research",
    index: "05",
    title: "AI Mental Health Chatbot Research",
    subtitle: "Companion Prototype · Springer LNNS / ICIVC 2025",
    shortDescription:
      "Research study and accompanying prototype exploring how AI chatbots can support personalized mental health care in a post-COVID-19 world.",
    category: "Research & NLP",
    tags: ["Research", "NLP", "AI/ML"],
    yearLabel: "2025 Publication",
    status: "Published (ICIVC 2025)",
    plateVariant: "mental-health",
    internalResearchLink: true,
    problem:
      "Post-pandemic demand for mental health support frequently outpaces access to traditional counseling due to availability, cost, and stigma.",
    contribution:
      "Co-authored the Springer LNNS / ICIVC 2025 research chapter and worked on the accompanying conversational AI exploration examining personalized support and responsible design boundaries.",
    implementationNotes: [
      "Grounded in the published ICIVC 2025 chapter examining accessibility, personalization, and ethical safeguards.",
      "Explores conversational NLP concepts aligned with supportive, non-clinical guidance.",
      "See the Research Archive section for complete publication metadata and BibTeX entry.",
    ],
    technicalDecisionsPlaceholder:
      "Placeholder: Insert exact model stack, dataset description, and verified evaluation findings directly from the final Springer LNNS manuscript.",
    technologies: ["Python", "NLP", "Conversational AI", "Research"],
    githubUrl: null,
    githubNote: "Add accompanying model repository URL if public",
    liveUrl: null,
    liveNote: "Add official Springer DOI URL in src/data/site.ts",
    mediaNote:
      "Conceptual research flow diagram shown — full publication metadata is listed in the Research Archive.",
  },
  {
    id: "gov-partner-dashboard",
    slug: "government-partner-enablement-dashboard",
    index: "06",
    title: "Government Partner Enablement Dashboard",
    subtitle: "Enterprise Partner & Pipeline Platform",
    shortDescription:
      "Enterprise web dashboard built with Next.js and Supabase for partner management, structured profiles, pipeline visibility, and reporting.",
    category: "Software Engineering",
    tags: ["Next.js", "Supabase", "Reporting"],
    yearLabel: "Enterprise Build",
    status: "Software Engineering",
    plateVariant: "partner-dashboard",
    problem:
      "Stakeholders managing partner enablement often rely on fragmented spreadsheets and status emails instead of a single operational view.",
    contribution:
      "Contributed to building the web dashboard modules spanning partner management, structured partner profiles, pipeline views, and operational reporting.",
    implementationNotes: [
      "Modern full-stack web architecture built on Next.js and Supabase.",
      "Centralizes partner profiles, enablement pipeline tracking, and reporting views.",
      "Presented without exposing confidential internal records or unverified metrics.",
    ],
    technicalDecisionsPlaceholder:
      "Placeholder: Document non-confidential schema decisions, authentication flow, and reporting architecture in src/data/site.ts.",
    technologies: ["Next.js", "Supabase", "TypeScript", "SQL"],
    githubUrl: null,
    githubNote: "Private repository / add link if shareable",
    liveUrl: null,
    liveNote: "Add non-confidential demo link if shareable",
    mediaNote:
      "Conceptual interface layout diagram shown — replace with approved non-confidential screenshots if shareable.",
  },
];

export const researchPublication = {
  title:
    "The Potential of AI Chatbots for Personalized Mental Health Support in a Post-Covid-19 World",
  authors: "Anushka Sagar, Nirali Garg, Sparshi Nirwan, and Khushboo",
  authorsNote:
    "Verify exact author order against your final published Springer chapter PDF.",
  venue: "ICIVC 2025",
  series: "Springer Lecture Notes in Networks and Systems (LNNS)",
  year: "2025",
  area: "Artificial Intelligence · Natural Language Processing · Digital Mental Health",
  summary:
    "This research chapter examines how AI-powered conversational agents and natural language processing can help scale accessible, personalized mental health support in a post-COVID-19 landscape. It considers opportunities for empathetic, context-aware interaction alongside the practical limits, privacy considerations, and responsible boundaries required for sensitive mental health applications.",
  keyThemes: [
    "Accessibility gaps and post-pandemic demand for mental health support.",
    "Role of NLP and conversational AI in enabling personalized, responsive interactions.",
    "Ethical boundaries, privacy expectations, and why human-led care remains essential.",
  ],
  /** Replace null with the official Springer Link / DOI URL */
  publicationUrl: null as string | null,
  doiPlaceholder: "Add official Springer DOI / link.springer.com URL in src/data/site.ts",
  bibtex: `@inproceedings{nirwan2025potential,
  title     = {The Potential of AI Chatbots for Personalized Mental Health Support in a Post-Covid-19 World},
  author    = {Sagar, Anushka and Garg, Nirali and Nirwan, Sparshi and Khushboo},
  booktitle = {International Conference on Intelligent Vision and Computing (ICIVC 2025)},
  series    = {Lecture Notes in Networks and Systems (LNNS)},
  publisher = {Springer},
  year      = {2025},
  note      = {Add volume, page range, and DOI from the published chapter}
}`,
};

export const experienceEntries: ExperienceEntry[] = [
  {
    id: "nextrove",
    index: "01",
    organization: "Nextrove",
    role: "AI & Salesforce Developer Intern",
    duration: "Add dates from CV",
    isDurationPlaceholder: true,
    type: "Internship",
    summary:
      "Worked across enterprise product development, Salesforce platform customization, workflow automation, operational reporting, and chatbot-related initiatives.",
    responsibilities: [
      "Contributed to product development initiatives inside an enterprise delivery team.",
      "Built and customized platform interfaces using Salesforce Lightning.",
      "Configured custom objects and fields to structure business workflows and records.",
      "Implemented guided automation flows with Salesforce Screen Flow.",
      "Created operational Reports for data visibility and stakeholder tracking.",
      "Supported chatbot-related work integrating conversational workflows.",
    ],
    technologies: [
      "Salesforce Lightning",
      "Screen Flow",
      "Custom Objects",
      "Reports",
      "Chatbot Workflows",
    ],
  },
  {
    id: "proofr",
    index: "02",
    organization: "Proofr",
    role: "Startup Catalyst",
    duration: "Add dates from CV",
    isDurationPlaceholder: true,
    type: "Startup Ecosystem",
    summary:
      "Engaged with early-stage startup workflows, product thinking, and builder community initiatives.",
    responsibilities: [
      "Collaborated within an early-stage startup ecosystem supporting product and builder momentum.",
      "Placeholder: Add specific verified initiatives or deliverables from your CV.",
    ],
    technologies: ["Startup Ecosystem", "Product Thinking", "Collaboration"],
  },
  {
    id: "gssoc",
    index: "03",
    organization: "GirlScript Summer of Code",
    role: "Open-Source Developer",
    duration: "Add dates from CV",
    isDurationPlaceholder: true,
    type: "Open Source",
    summary:
      "Contributed to collaborative open-source development using Git and GitHub engineering workflows.",
    responsibilities: [
      "Participated in open-source software development and collaborative pull-request workflows.",
      "Placeholder: Add specific repositories or merged PR references from your CV.",
    ],
    technologies: ["Open Source", "Git", "GitHub"],
  },
];

export const achievementEntries: AchievementEntry[] = [
  {
    id: "sem-v-topper",
    index: "01",
    title: "Semester V Department Topper",
    label: "GPA 9.96",
    category: "Academic Distinction",
    yearOrTerm: "Semester V",
    description:
      "Recognized as Department Topper in Semester V of the B.Tech Artificial Intelligence and Data Science program at VIPS Technical Campus, GGSIPU, with a 9.96 GPA.",
    evidenceUrl: null,
    evidenceNote: "Optional: attach merit list or academic record link",
  },
  {
    id: "microsoft-ideathon",
    index: "02",
    title: "Top 5 — Microsoft Ideathon",
    label: "Top 5 / 40 Teams",
    category: "Innovation & Competition",
    yearOrTerm: "Add year from CV",
    description:
      "Selected among the Top 5 teams out of 40 participating teams at the Microsoft Ideathon.",
    evidenceUrl: null,
    evidenceNote: "Optional: attach certificate or event link",
  },
  {
    id: "springer-publication",
    index: "03",
    title: "Published Springer LNNS Research Chapter",
    label: "ICIVC 2025",
    category: "Research Publication",
    yearOrTerm: "2025",
    description:
      "Co-authored 'The Potential of AI Chatbots for Personalized Mental Health Support in a Post-Covid-19 World' in Springer Lecture Notes in Networks and Systems (ICIVC 2025).",
    evidenceUrl: null,
    evidenceNote: "Add Springer DOI link in src/data/site.ts",
    relatedHref: "#research",
  },
  {
    id: "certifications",
    index: "04",
    title: "Technical Certifications & Credentials",
    label: "Editable Slot",
    category: "Certifications",
    yearOrTerm: "Update from CV",
    description:
      "Placeholder: Add verified course certificates, technical credentials, and issuer names directly from your latest CV in src/data/site.ts. No unverified credentials have been invented.",
    evidenceUrl: null,
    evidenceNote: "Add credential URLs in src/data/site.ts",
  },
];
