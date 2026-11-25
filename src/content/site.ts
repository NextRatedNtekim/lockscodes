// Central content for the LocksCodes portfolio.
// Every page reads from this file. Empty strings are hidden by the UI,
// so you can fill the blanks later without touching any component.

export type IconKey = "code" | "globe" | "rocket" | "brain" | "smartphone" | "layers";

export interface Project {
  id: string;
  name: string;
  tagline: string;
  description: string;
  type: string;
  category: string;
  /** Filter buckets on /projects. Must match `projects.categories`. */
  filters: string[];
  role: string;
  status: "Live" | "In Development";
  featured: boolean;
  technologies: string[];
  highlights: string[];
  thumbnail: string;
  liveUrl: string;
  liveLabel: string;
  githubUrl: string;
}

const skills = [
  { name: "Frontend", items: ["HTML", "CSS", "JavaScript", "TypeScript", "React", "Next.js", "Vite", "Tailwind CSS", "Framer Motion", "Zustand"] },
  { name: "Backend", items: ["Node.js", "API development", "Authentication", "Server-side development"] },
  { name: "Database", items: ["PostgreSQL", "Supabase", "Neon", "Prisma"] },
  { name: "Mobile", items: ["React Native", "Expo"] },
  { name: "Tools and infrastructure", items: ["Git", "GitHub", "Vercel", "Cloudflare", "Firebase", "EAS"] },
  { name: "AI", items: ["AI API integration", "LLM integration", "Prompt engineering", "AI application development"] },
];

export const siteConfig = {
  brand: {
    name: "LocksCodes",
    founder: "Samuel Ntekim",
    title: "Full-stack developer and founder",
    tagline: "Building Beyond Code.",
    description:
      "LocksCodes is the agency of Samuel Ntekim, a self-taught full-stack developer and AI engineer. We ship websites, web apps and mobile apps.",
    location: "Nigeria",
    availability: "Open to opportunities",
    domain: "lockscodes.xyz",
    email: "ntekimnextgenx5@gmail.com",
    phone: "",
    whatsapp: "",
  },

  seo: {
    title: "LocksCodes | Samuel Ntekim, full-stack developer and founder",
    description:
      "LocksCodes is the agency of Samuel Ntekim, a self-taught full-stack developer and AI engineer building web apps, mobile apps and AI features.",
    keywords: [
      "LocksCodes",
      "Samuel Ntekim",
      "Full-stack developer",
      "Software developer Nigeria",
      "Remote full-stack developer",
      "AI engineer",
      "Next.js developer",
      "React developer",
      "Web and app agency",
    ],
    author: "Samuel Ntekim",
    ogImage: "/og-image.png",
    twitterHandle: "@underrated_lx",
    googleSearchConsoleVerification: "",
  },

  navigation: [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "Projects", href: "/projects" },
    { label: "Experience", href: "/experience" },
    { label: "Contact", href: "/contact" },
  ],

  skills,

  // ============================================
  // HOME
  // ============================================
  home: {
    hero: {
      name: "Samuel Ntekim",
      title: "Full-stack developer and founder of LocksCodes",
      headline: ["Building", "Beyond Code."],
      description:
        "I'm a self-taught full-stack developer and AI engineer. I build web apps, mobile apps and the backends behind them, and I ship them under LocksCodes.",
      primaryCTA: { label: "Explore my projects", href: "/projects" },
      secondaryCTA: { label: "Let's work together", href: "/contact" },
      resumeUrl: "",
    },

    introduction: {
      title: "Structure first, then the finish.",
      statement:
        "I trained in Civil and Structural Engineering, and it shapes how I build software. Get the foundations right first: the data model, authentication, deployment. Then make it look and feel good. Four years in, I work across the whole stack, from React interfaces to Supabase backends and AI features.",
      highlights: [
        "Full-stack web development",
        "Mobile apps with React Native",
        "AI-powered features",
        "Founder-led delivery",
      ],
    },

    capabilities: {
      title: "What I build",
      description: "Four areas I work in, from first sketch to deployed product.",
      items: [
        {
          title: "Full-stack products",
          description:
            "React and Next.js frontends wired to Node.js APIs, Supabase or PostgreSQL, authentication and payments. One person owns the whole path from screen to database.",
          icon: "code" as IconKey,
        },
        {
          title: "Websites for businesses",
          description:
            "Fast, responsive sites for businesses and startups that need to look credible online and be easy to contact. Built, deployed and handed over on Vercel.",
          icon: "globe" as IconKey,
        },
        {
          title: "Mobile apps",
          description:
            "Cross-platform apps with React Native and Expo, including a computer-based testing app for students with premium access.",
          icon: "smartphone" as IconKey,
        },
        {
          title: "AI features",
          description:
            "LLM integrations, prompt design and AI APIs added to products where they save people real time, not as a gimmick.",
          icon: "brain" as IconKey,
        },
      ],
    },

    featuredProjects: {
      title: "Selected projects",
      description: "Scroll to move through screens from the apps I've built, starting with Theorem JUPEB.",
      cta: { label: "View all projects", href: "/projects" },
      /**
       * Phone screens for the pinned scroll showcase. Drop any image into /public/phones
       * (828x1736 works best) and point `src` at it to swap a screen for another app.
       */
      screens: [
        { src: "/phones/01-home-tab.webp", title: "Theorem JUPEB", subtitle: "Home", href: "https://theorm-landing-page.vercel.app/" },
        { src: "/phones/09-premium-upgrade.webp", title: "Theorem JUPEB", subtitle: "Premium upgrade", href: "https://theorm-landing-page.vercel.app/" },
        { src: "/phones/16-cbt-active-question.webp", title: "Theorem JUPEB", subtitle: "Computer-based test", href: "https://theorm-landing-page.vercel.app/" },
        { src: "/phones/20-analytics-overview.webp", title: "Theorem JUPEB", subtitle: "Analytics", href: "https://theorm-landing-page.vercel.app/" },
        { src: "/phones/19-exam-simulation.webp", title: "Theorem JUPEB", subtitle: "Exam simulation", href: "https://theorm-landing-page.vercel.app/" },
        { src: "/phones/17-cbt-results.webp", title: "Theorem JUPEB", subtitle: "Results", href: "https://theorm-landing-page.vercel.app/" },
        { src: "/phones/02-library-overview.webp", title: "Theorem JUPEB", subtitle: "Library", href: "https://theorm-landing-page.vercel.app/" },
        { src: "/phones/14-community.webp", title: "Theorem JUPEB", subtitle: "Community", href: "https://theorm-landing-page.vercel.app/" },
      ],
    },

    founderSection: {
      title: "Building through LocksCodes",
      description:
        "LocksCodes is the name I ship under. It is where client work, my own products and experiments with new technology live side by side, held to the same standard of engineering.",
      cta: { label: "More about LocksCodes", href: "/about" },
    },

    currentFocus: {
      title: "Currently focused on",
      items: [
        "Shipping Theorem JUPEB, a study and testing app for JUPEB students",
        "Getting WithTaskr ready for launch",
        "Going deeper on AI engineering and intelligent applications",
        "Taking on remote full-stack roles and select client projects",
      ],
    },

    faq: {
      title: "Frequently asked questions",
      items: [
        { q: "How long does a project take?", a: "A focused landing page takes about a week. A full product with auth, a database and real-time features usually takes several weeks. You get a clear timeline after the first call." },
        { q: "How much does a project cost?", a: "It depends on scope, features and timeline. Send a short brief and we reply with a fixed quote." },
        { q: "Do you need a deposit?", a: "Yes. A 40% deposit starts the project, and the balance is due at launch." },
        { q: "Do you handle design too?", a: "Yes. UI/UX direction, branding and front-to-back development come from one team, so you don't coordinate separate designers and developers." },
        { q: "Can you work remotely?", a: "Yes. We work fully remote across time zones, with async updates and check-ins that suit you." },
        { q: "What do you build with?", a: "React, Next.js, TypeScript, Tailwind, Framer Motion and Supabase for most work. We pick a different tool when it fits better." },
      ],
    },

    finalCTA: {
      title: "Have an idea worth building?",
      description:
        "Whether it's a product, a client project or a full-time remote role, send me a message and I'll reply with questions and next steps.",
      button: { label: "Start a conversation", href: "/contact" },
    },
  },

  // ============================================
  // ABOUT
  // ============================================
  about: {
    pageTitle: "About",
    headline: "The person behind LocksCodes",

    introduction: {
      title: "Hello, I'm Samuel Ntekim.",
      description:
        "I'm a self-taught full-stack developer and AI engineer based in Nigeria. I started out studying civil engineering, and I taught myself to code because I wanted to build things people could actually use.",
      /** Portrait for the About page. Leave empty to show the placeholder, or set e.g. "/me.jpg" (4:5 works best). */
      image: "",
      imageAlt: "Portrait of Samuel Ntekim",
    },

    story: {
      title: "My journey",
      paragraphs: [
        "I came to software sideways. My background is in Civil and Structural Engineering, where you learn to respect load paths, tolerances and what happens when a foundation is rushed.",
        "Curiosity about what you could build with code turned into a habit, and the habit turned into a career. I taught myself the web stack one project at a time, shipping small things until the small things got bigger.",
        "Today I work across the whole stack: React and Next.js on the front, Node.js, Supabase and PostgreSQL behind it, and AI APIs where they earn their place.",
        "I'm still learning and still building. The projects keep getting more ambitious, and I want the next ones to be built alongside a strong remote team.",
      ],
    },

    identity: {
      title: "Developer, founder, builder",
      roles: [
        {
          title: "Full-stack developer",
          description:
            "Frontend and backend, built by the same hands so nothing gets lost in the handoff.",
        },
        {
          title: "Founder of LocksCodes",
          description:
            "An agency that ships websites and apps for businesses.",
        },
        {
          title: "Product builder",
          description:
            "WithTaskr and Theorem are products I carry from idea all the way to deployment.",
        },
        {
          title: "AI engineer in practice",
          description:
            "Integrating LLMs and AI APIs into real products, with the engineering around them to make them dependable.",
        },
      ],
    },

    philosophy: {
      title: "How I work",
      description:
        "Software is more than code. Good products come from understanding the problem, making sound technical decisions, and finishing what you start.",
      principles: [
        {
          title: "Build with purpose",
          description: "Every product should solve a real problem or create real value for someone.",
        },
        {
          title: "Keep learning",
          description: "The stack keeps moving. I stay curious and pick up what the work demands.",
        },
        {
          title: "Look past the interface",
          description:
            "A good frontend isn't enough. Architecture, performance, usability and reliability are part of the job.",
        },
        {
          title: "Ship it",
          description: "Ideas are cheap. Building, testing, refining and delivering is what makes them matter.",
        },
      ],
    },

    lockscodes: {
      title: "About LocksCodes",
      description:
        "LocksCodes is the agency and brand behind my work: client projects, my own products and everything I'm learning along the way.",
      mission:
        "Build modern digital products that solve real problems, and ship them properly.",
      vision:
        "Grow into a technology brand known for dependable products, intelligent applications and well-built software.",
      services: [
        "Full-stack web development",
        "Web application development",
        "Custom software development",
        "Mobile application development",
        "AI-powered applications",
        "Digital product development",
      ],
      future:
        "Over time LocksCodes is meant to grow beyond solo projects into a place for building products, trying new ideas and collaborating with other builders.",
    },

    interests: [
      "Software engineering",
      "Artificial intelligence",
      "Product development",
      "Entrepreneurship",
      "Building in public",
      "Gamification",
    ],

    personalDetails: {
      location: "Nigeria",
      education: "Civil Engineering, University of Nigeria, Nsukka",
    },

    skills: { title: "Technologies and tools", categories: skills },

    aboutCTA: {
      title: "Let's build something",
      description: "I'm interested in meaningful projects, collaboration and roles where I can build.",
      button: { label: "Get in touch", href: "/contact" },
    },
  },

  // ============================================
  // PROJECTS
  // ============================================
  projects: {
    pageTitle: "Projects",
    headline: "Things I've built",
    description:
      "Client sites, apps of my own and demos, from first commit to deployment. Open any card for the stack and what it does.",

    categories: ["All", "Web Applications", "Mobile Applications", "Client Projects", "Personal Projects"],

    items: [
      {
        id: "theorem-jupeb",
        name: "Theorem JUPEB",
        tagline: "A study and testing app for JUPEB students.",
        description:
          "Theorem JUPEB is a mobile app that gives students learning materials, computer-based tests, past questions, analytics and premium resources in one place. It ships with its own backend and content management system.",
        type: "Product",
        category: "Mobile app",
        filters: ["Mobile Applications", "Client Projects"],
        role: "Developer",
        status: "In Development",
        featured: true,
        technologies: ["React Native", "Expo", "TypeScript", "Supabase", "PostgreSQL", "Next.js", "Prisma", "Neon", "Cloudflare R2", "Paystack"],
        highlights: [
          "Computer-based testing system",
          "Question and answer management",
          "Learning materials and notes",
          "Student analytics",
          "Authentication and premium access",
          "Backend and content management system",
          "Payment integration",
        ],
        thumbnail: "/work/theorem.png",
        liveUrl: "https://theorm-landing-page.vercel.app/",
        liveLabel: "Visit landing page",
        githubUrl: "",
      },
      {
        id: "magnum-event-rentals",
        name: "Magnum Event Rentals",
        tagline: "A website for an event rental business.",
        description:
          "A website for Magnum Event Rentals that puts the business online, shows its services and gives customers an easy way to find and contact it.",
        type: "Client project",
        category: "Website",
        filters: ["Web Applications", "Client Projects"],
        role: "Web developer",
        status: "Live",
        featured: true,
        technologies: ["React", "TypeScript", "Tailwind CSS", "Vercel"],
        highlights: ["Service showcase", "Responsive on every screen size", "Easy ways to get in touch", "Deployed on Vercel"],
        thumbnail: "/work/magnum.png",
        liveUrl: "https://www.magnumeventrentals.com/",
        liveLabel: "Visit live site",
        githubUrl: "",
      },
      {
        id: "withtaskr",
        name: "WithTaskr",
        tagline: "A productivity app that makes finishing tasks feel like a game.",
        description:
          "WithTaskr pairs task management with gamification to build consistency: a dashboard, progress tracking, analytics and a leaderboard keep people coming back.",
        type: "Personal product",
        category: "Web app",
        filters: ["Web Applications", "Personal Projects"],
        role: "Product developer",
        status: "In Development",
        featured: true,
        technologies: ["React", "Vite", "Tailwind CSS", "Supabase", "Zustand", "Framer Motion"],
        highlights: ["Task management", "Gamification", "Productivity tracking", "User dashboard", "Analytics", "Leaderboard"],
        thumbnail: "/work/taskr.png",
        liveUrl: "https://taskr-liard.vercel.app",
        liveLabel: "Open the app",
        githubUrl: "",
      },
      {
        id: "estatoo",
        name: "Estatoo",
        tagline: "A property marketplace built around the Nigerian market.",
        description:
          "A real estate listings site for browsing and searching properties, with data loaded from an API.",
        type: "Personal project",
        category: "Web app",
        filters: ["Web Applications", "Personal Projects"],
        role: "Developer",
        status: "Live",
        featured: false,
        technologies: ["React", "Tailwind CSS", "REST API"],
        highlights: ["Property listings", "API-driven data", "Responsive layout"],
        thumbnail: "/work/estate.png",
        liveUrl: "https://real-estate-psi-beryl.vercel.app",
        liveLabel: "Visit live site",
        githubUrl: "",
      },
      {
        id: "wearix",
        name: "Wearix",
        tagline: "A fashion storefront with a full cart and checkout flow.",
        description:
          "An e-commerce storefront for premium fashion, covering product browsing, cart, checkout and API integration.",
        type: "Personal project",
        category: "E-commerce",
        filters: ["Web Applications", "Personal Projects"],
        role: "Developer",
        status: "Live",
        featured: false,
        technologies: ["React", "Tailwind CSS", "REST API"],
        highlights: ["Product catalogue", "Cart and checkout", "API integration"],
        thumbnail: "/work/shop.png",
        liveUrl: "https://shopifydemo-beta.vercel.app/",
        liveLabel: "Visit live site",
        githubUrl: "",
      },
      {
        id: "restaurant-ordering",
        name: "Restaurant Ordering",
        tagline: "A food-ordering site for a restaurant.",
        description:
          "A restaurant website where customers browse the menu and build an order, written in JavaScript with Tailwind and an API behind it.",
        type: "Demo project",
        category: "Web app",
        filters: ["Web Applications", "Personal Projects"],
        role: "Developer",
        status: "Live",
        featured: false,
        technologies: ["JavaScript", "Tailwind CSS", "REST API"],
        highlights: ["Menu browsing", "Order building", "API-driven data"],
        thumbnail: "/work/kitchen.png",
        liveUrl: "https://restaurant-demo-nine-opal.vercel.app",
        liveLabel: "Visit live site",
        githubUrl: "",
      },
    ] satisfies Project[],

    projectCTA: {
      title: "Have a project in mind?",
      description: "Tell me what you want to build and I'll tell you how I'd approach it.",
      button: { label: "Let's work together", href: "/contact" },
    },
  },

  // ============================================
  // EXPERIENCE
  // ============================================
  experience: {
    pageTitle: "Experience",
    headline: "My path in technology",
    description:
      "Four years of self-directed learning, freelance work and building products, on top of an engineering education.",
    introduction:
      "No single employer, no shortcut. I built this experience by shipping: client sites, my own apps and a mobile product still in development.",

    timeline: [
      {
        id: "lockscodes",
        company: "LocksCodes",
        position: "Founder and full-stack developer",
        type: "Founder, independent",
        location: "Nigeria",
        startDate: "",
        endDate: "",
        current: true,
        description:
          "Running LocksCodes as an agency and product studio, from the first conversation with a client to the deployed result.",
        responsibilities: [
          "Designing and building web apps and digital products",
          "Developing frontend and backend systems end to end",
          "Integrating AI APIs and LLMs into products",
          "Owning delivery from concept through deployment",
        ],
        technologies: ["Next.js", "React", "TypeScript", "Supabase", "Node.js"],
      },
      {
        id: "freelance-development",
        company: "Freelance",
        position: "Web developer",
        type: "Freelance, remote",
        location: "Remote",
        startDate: "",
        endDate: "",
        current: true,
        description:
          "Websites and digital tools for clients, delivered remotely and maintained after launch.",
        responsibilities: [
          "Turning client requirements into scoped builds",
          "Building responsive interfaces and wiring up functionality",
          "Deploying, handing over and maintaining finished projects",
        ],
        technologies: ["React", "TypeScript", "Tailwind CSS", "Vercel"],
      },
    ],

    education: [
      {
        institution: "University of Nigeria, Nsukka",
        qualification: "",
        field: "Civil Engineering",
        startDate: "",
        endDate: "",
        current: false,
        location: "Nigeria",
        description:
          "The engineering background behind how I approach software: foundations first, then everything built on top.",
      },
    ],

    certifications: [] as { name: string; institution: string; date: string; credentialUrl: string }[],

    skills: { title: "Technical skills", categories: skills },

    resume: { label: "Download resume", url: "" },

    experienceCTA: {
      title: "Interested in working together?",
      description: "I'm open to remote full-stack roles, collaborations and client projects.",
      button: { label: "Contact me", href: "/contact" },
    },
  },

  // ============================================
  // CONTACT
  // ============================================
  contact: {
    pageTitle: "Contact",
    headline: "Let's build something together",
    description:
      "A project, a role, a collaboration or just a question. Send it over and I'll reply by email.",
    introduction:
      "I work with businesses, startups and teams anywhere in the world, fully remote.",

    availability: {
      status: "Open to opportunities",
      message: "Taking on remote full-stack roles, freelance projects and collaborations.",
    },

    contactInformation: {
      email: "ntekimnextgenx5@gmail.com",
      phone: "",
      whatsapp: "",
      location: "Nigeria",
      timezone: "WAT (UTC+1)",
    },

    socialLinks: [
      { platform: "GitHub", username: "underrated-lx", url: "https://github.com/underrated-lx", icon: "github" },
      { platform: "X", username: "underrated_lx", url: "https://x.com/underrated_lx", icon: "twitter" },
      { platform: "LinkedIn", username: "", url: "", icon: "linkedin" },
      { platform: "Instagram", username: "", url: "", icon: "instagram" },
    ],

    form: {
      title: "Send a message",
      submitLabel: "Send message",
      successMessage: "Message sent. I'll reply by email as soon as I can.",
      errorMessage: "The message didn't send. Please email me directly instead.",
    },

    projectInquiry: {
      enabled: true,
      title: "Project brief",
      description: "Share what you're building, the budget range and when you need it.",
      projectTypes: ["Website", "Web app", "Mobile app", "AI feature", "Not sure yet"],
      budgets: ["Under $500", "$500 to $2,000", "$2,000 to $5,000", "$5,000+", "Not sure yet"],
      timelines: ["As soon as possible", "Within a month", "1 to 3 months", "Flexible"],
    },

    finalCTA: {
      title: "Great ideas begin with a conversation.",
      description: "Reach out and we'll work out what to build.",
    },
  },

  // ============================================
  // FOOTER
  // ============================================
  footer: {
    brand: "LocksCodes",
    description: "A web and app agency founded by Samuel Ntekim. Websites, web apps, mobile apps and AI features, shipped remotely.",
    founder: "Founded by Samuel Ntekim",
    tagline: "Building Beyond Code.",
    legal: { privacyPolicy: "", terms: "" },
  },
};

export type SiteConfig = typeof siteConfig;
