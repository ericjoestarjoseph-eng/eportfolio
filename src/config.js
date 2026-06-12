export const config = {
  personalInfo: {
    name: "Alex Morgan",
    role: "Creative Developer & UI/UX Architect",
    tagline: "I build high-performance, visually stunning web applications blending cutting-edge engineering with user-centric design aesthetics.",
    bio: "I am a passionate software engineer and designer based in San Francisco, CA. Over the past 5 years, I've specialized in crafting interactive digital experiences that bridge the gap between complex software architectures and elegant interfaces. I focus on web standards, layout performance, and micro-interactions that make applications feel alive.",
    location: "San Francisco, CA",
    email: "alex.morgan.dev@example.com",
    github: "https://github.com",
    linkedin: "https://linkedin.com",
    resume: "#"
  },
  stats: [
    { number: "5+", label: "Years of Experience" },
    { number: "40+", label: "Projects Delivered" },
    { number: "15+", label: "Happy Clients" },
    { number: "250K+", label: "Lines of Code" }
  ],
  projects: [
    {
      title: "Synthetix Finance Dashboard",
      category: "development",
      description: "A real-time Web3 DeFi dashboard tracking yield optimization metrics across multiple EVM-compatible chains. Built with custom charting engines and glassmorphic UI elements.",
      tags: ["React", "TypeScript", "Ethers.js", "ChartJS", "Web3"],
      githubLink: "https://github.com",
      liveLink: "https://example.com",
      imageClass: "gradient-proj-1"
    },
    {
      title: "Helios Design System",
      category: "design",
      description: "A comprehensive, accessible design system containing 40+ atomic components, written in custom CSS variables with complete tokens for Figma and code integration.",
      tags: ["Figma", "Design System", "CSS Variables", "HTML5", "Accessibility"],
      githubLink: "https://github.com",
      liveLink: "https://example.com",
      imageClass: "gradient-proj-2"
    },
    {
      title: "Nova AI Chat Application",
      category: "development",
      description: "An AI-powered workspace collaboration application with markdown support, voice command activation, and real-time streaming text generation using Server-Sent Events.",
      tags: ["Node.js", "SvelteKit", "OpenAI API", "WebSockets", "CSS Grid"],
      githubLink: "https://github.com",
      liveLink: "https://example.com",
      imageClass: "gradient-proj-3"
    },
    {
      title: "Orbit Spatial Platform",
      category: "design",
      description: "Interactive visual UI mockups and prototyping for a collaborative virtual mapping platform utilizing 3D assets and responsive floating overlays.",
      tags: ["UI Design", "Figma", "Three.js Mockup", "Spline", "Prototyping"],
      githubLink: "https://github.com",
      liveLink: "https://example.com",
      imageClass: "gradient-proj-4"
    },
    {
      title: "Aura E-Commerce Concept",
      category: "development",
      description: "A minimal, highly interactive e-commerce store front with custom dynamic cart transition, WebGL page loader transitions, and page state caching.",
      tags: ["VueJS", "Pinia", "Vite", "GSAP", "CSS Flexbox"],
      githubLink: "https://github.com",
      liveLink: "https://example.com",
      imageClass: "gradient-proj-5"
    },
    {
      title: "Aether Editor",
      category: "development",
      description: "A lightweight, markdown-based note-taking app running completely client-side in the browser, featuring canvas mind-mapping and secure local encryption.",
      tags: ["Vanilla JS", "Crypto API", "HTML5 Canvas", "IndexedDB", "CSS Theme"],
      githubLink: "https://github.com",
      liveLink: "https://example.com",
      imageClass: "gradient-proj-6"
    }
  ],
  skills: [
    {
      category: "Frontend Development",
      items: [
        { name: "HTML5 / JavaScript (ES6+)", percentage: 95 },
        { name: "TypeScript", percentage: 90 },
        { name: "React / Svelte / Vue", percentage: 88 },
        { name: "CSS Grid / Flexbox / Animations", percentage: 95 },
        { name: "Web Performance & SEO", percentage: 85 }
      ]
    },
    {
      category: "Backend & Systems",
      items: [
        { name: "Node.js (Express / Fastify)", percentage: 85 },
        { name: "Python (FastAPI / Django)", percentage: 80 },
        { name: "RESTful & GraphQL APIs", percentage: 90 },
        { name: "SQL & NoSQL Databases", percentage: 75 },
        { name: "Docker & Cloud Deployments", percentage: 70 }
      ]
    },
    {
      category: "Design & Tooling",
      items: [
        { name: "UI/UX & Product Design", percentage: 90 },
        { name: "Figma (Auto Layout & Systems)", percentage: 95 },
        { name: "Git Version Control", percentage: 90 },
        { name: "Vite / Webpack / Bundling", percentage: 85 },
        { name: "Web Accessibility (WCAG)", percentage: 80 }
      ]
    }
  ],
  experience: [
    {
      role: "Lead Interactive Developer",
      company: "Luminary Digital",
      duration: "2023 - Present",
      description: [
        "Architected core responsive UI components for multi-tenant web application dashboards, improving page speed scores by 35%.",
        "Pioneered a company-wide shared CSS design system tokenized across design and frontend implementation.",
        "Collaborated with product designers to build custom interactive visual features (WebGL, HTML5 Canvas)."
      ]
    },
    {
      role: "Senior Frontend Engineer",
      company: "Aether Lab Systems",
      duration: "2021 - 2023",
      description: [
        "Led a team of three frontend developers to build an AI productivity application with high-frequency live data streaming.",
        "Refactored legacy application style configurations into cohesive responsive layout sheets.",
        "Implemented rigorous automated UI component unit and integration testing workflows."
      ]
    },
    {
      role: "UI/UX Developer",
      company: "Apex Tech Agency",
      duration: "2019 - 2021",
      description: [
        "Designed and implemented high-fidelity marketing websites and custom applications for Fortune 500 clients.",
        "Crafted interactive product animations using CSS keyframes and JavaScript layout triggers.",
        "Analyzed website user flows to optimize conversion rates and layout accessibility."
      ]
    }
  ]
};
