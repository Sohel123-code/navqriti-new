// Concise website copy from NavQriti's Products, Services & Platforms content.
// Planned capabilities and access conditions are intentionally kept explicit.
export const products = [
  { id: "compass", title: "DeepTech Discovery & Career Compass", short: "Discover your direction.", audience: "For schools", icon: "compass", href: "/products/deeptech-career-compass", description: "Guided discovery of emerging technologies, learning pathways and future careers.", features: ["Interactive activities", "Technology exploration", "Informed study choices"], detail: "Explore AI, quantum, robotics, electronics, intelligent manufacturing and industrial automation through school-focused activities." },
  { id: "nxtmove", title: "NXTMOVE", short: "Build industry-ready skills.", audience: "Industry-ready skilling", icon: "route", href: "/products/nxtmove", description: "A structured pathway from foundational skills to advanced technology, projects and industry exposure.", features: ["Foundational learning", "Project-based practice", "Industry exposure"], detail: "Designed to connect learning with practical application and the capabilities needed in an evolving workplace." },
  { id: "ai-access", title: "AI Ecosystem Access & Guided Exploration", audience: "Learn · Research · Experiment", icon: "network", href: "/artificial-intelligence#ai-ecosystem", description: "Explore relevant AI tools, compare outputs and test workflows with guidance.", features: ["Approved access pathways", "Tool comparison", "Responsible experimentation"], detail: "Identify eligible academic, institutional or research access. Experiment with Generative AI, foundation models and Applied AI; document findings and verify outputs. Guidance covers data protection, security, intellectual property and human oversight." },
  { id: "ai-learning", title: "AI-Enabled Learning Experiences", audience: "Understand through practice", icon: "book", description: "Generative AI and intelligent tools for guided practice, contextual learning and technology literacy.", features: ["Guided practice", "Contextual learning", "Technology literacy"], detail: "Features and deployment depend on the product configuration and implementation." },
  { id: "ai-prototyping", title: "AI Prototyping & Applied Innovation", audience: "From problem to prototype", icon: "boxes", description: "Shape a useful AI concept through workflow design, prototyping and iterative testing.", features: ["Define the use case", "Build & test", "Plan validation"], detail: "Work may include problem framing, workflow design, prototype development, validation planning and refinement, subject to project scope." },
];

export const services = [
  { id: "research", title: "Research & Scientific Support", icon: "search", description: "Frame questions, synthesise evidence and develop research methods.", features: ["Literature & evidence synthesis", "Analytical studies", "Collaborative investigations"] },
  { id: "development", title: "AI & Technology Development", icon: "cpu", description: "Develop AI applications, knowledge systems and intelligent workflows around a defined need.", features: ["AI-enabled applications", "Knowledge systems", "Workflow development"] },
  { id: "prototyping", title: "Product Development & Prototyping", icon: "boxes", description: "Turn a problem into a concept, proof of concept and testable prototype.", features: ["Concept & prototype planning", "Proof-of-concept design", "Testing & improvement"] },
  { id: "institutions", title: "Institutional Innovation & Capability Development", icon: "school", description: "Build institutional capability through awareness, applied learning and innovation programmes.", features: ["Faculty & mentor engagement", "Technology awareness", "Applied learning initiatives"] },
  { id: "advisory", title: "Strategic Technology Advisory", icon: "compass", description: "Assess opportunities and plan the path from research to practical application.", features: ["Technology landscape reviews", "Use-case identification", "Solution scoping"] },
  { id: "adoption", title: "AI Adoption & Institutional Support", icon: "network", description: "Help teams compare tools, navigate approved access and create responsible AI workflows.", features: ["Use-case & tool evaluation", "Approved access guidance", "Internal AI understanding"] },
];

export const platforms = [
  { id: "nxtmove", title: "NXTMOVE", icon: "route", status: "Platform concept", description: "A structured path from foundational learning to advanced skills, projects and industry exposure.", features: ["Learn the foundations", "Develop advanced skills", "Apply through projects"], href: "/products/nxtmove", linkLabel: "Explore the skilling pathway", stages: ["Foundations", "Skills", "Projects", "Industry"] },
  { id: "nyeras-lms", title: "Nyeras LMS with Extended AI", icon: "book", status: "Platform direction", description: "Learning delivery with potential AI assistance, content discovery, learner support and analytics.", features: ["Learning delivery", "Potential AI assistance", "Potential learning analytics"], href: "/platforms/nyeras-lms", linkLabel: "Explore Nyeras LMS", stages: ["Content", "Learning", "Assistance", "Insights"] },
  { id: "deeptech-simulation", title: "Gamified DeepTech Simulation Portal", icon: "atom", status: "Demonstration-oriented", description: "Explore emerging technologies through simulations, interactive activities and scenario-based learning.", features: ["Guided simulations", "Interactive activities", "Scenario-based experiences"], stages: ["Explore", "Simulate", "Experiment", "Understand"] },
  { id: "ai-experimentation", title: "AI Exploration & Experimentation Environment", icon: "flask", status: "Subject to approved implementation", description: "A guided environment for AI tools and workflows in learning, research and prototyping.", features: ["Explore relevant tools", "Test research workflows", "Develop prototypes"], stages: ["Question", "Compare", "Test", "Evaluate"] },
];

export const capabilityAreas = [
  { title: "Generative AI & Foundation Models", icon: "sparkles", description: "Language, image, audio and multimodal systems for ideation, content, synthesis and prototyping." },
  { title: "Applied AI & Intelligent Workflows", icon: "workflow", description: "Analysis, decision support and automation grounded in measurable needs and practical constraints." },
  { title: "AI Agents & Workflow Design", icon: "bot", description: "Multi-step, tool-using workflows with permissions, verification, oversight and failure handling." },
  { title: "AI for Research & Knowledge Discovery", icon: "search", description: "Literature exploration, extraction, synthesis and hypothesis development, with source checks and researcher judgement." },
  { title: "AI Prototyping & Product Development", icon: "boxes", description: "Problem definition, use-case design, workflow development, prototype testing and refinement." },
];

export const audiences = [
  ["Schools & school networks", "Introduce emerging technologies."],
  ["Colleges & universities", "Develop applied technology capabilities."],
  ["Researchers & scholars", "Explore AI-supported knowledge workflows."],
  ["Faculty & mentors", "Support learning and innovation."],
  ["Startups, professionals & industry", "Investigate AI products and processes."],
  ["Public institutions & ecosystem partners", "Plan research and capability initiatives."],
];

export const accessNote = "AI access depends on provider terms, licensing, institutional permissions, eligibility and project requirements.";
export const platformNote = "Platform capabilities may evolve through development, testing and validation. Availability and AI features are subject to implementation and applicable permissions.";
export const journey = [
  ["Discover", "Understand the problem."], ["Research", "Explore evidence and possibilities."],
  ["Develop", "Build a working approach."], ["Validate", "Test against real needs."],
  ["Deploy", "Apply responsibly."], ["Scale", "Extend what works."],
];
