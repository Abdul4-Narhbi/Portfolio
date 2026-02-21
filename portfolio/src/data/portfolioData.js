const portfolioData = {
  name: "Alex Morgan",
  title: "Full-Stack Developer & Designer",
  tagline: "I craft thoughtful digital experiences that merge clean code with elegant design.",
  about:
    "I'm a passionate developer with 5+ years of experience building web applications that are fast, accessible, and beautiful. I love turning complex problems into simple, intuitive interfaces. When I'm not coding, you'll find me hiking, reading, or experimenting with generative art.",
  skills: [
    { category: "Frontend", items: ["React", "TypeScript", "Next.js", "Tailwind CSS", "Framer Motion"] },
    { category: "Backend", items: ["Node.js", "Python", "PostgreSQL", "REST APIs", "GraphQL"] },
    { category: "Tools", items: ["Git", "Figma", "Docker", "AWS", "Vercel"] },
  ],
  projects: [
    {
      title: "Luminary",
      description: "A real-time collaborative whiteboard app with AI-assisted drawing. Built for teams who think visually.",
      tech: ["React", "WebSockets", "Canvas API", "OpenAI"],
      color: "#e8f4f0",
      accent: "#2d8a6e",
    },
    {
      title: "Harvest",
      description: "A personal finance tracker that uses smart categorization and beautiful charts to help you understand your money.",
      tech: ["Next.js", "Prisma", "PostgreSQL", "Chart.js"],
      color: "#f4f0e8",
      accent: "#8a6e2d",
    },
    {
      title: "Nomad",
      description: "A travel planning platform for remote workers. Find co-working spaces, community events, and local gems.",
      tech: ["React", "Node.js", "Google Maps API", "Stripe"],
      color: "#f0e8f4",
      accent: "#6e2d8a",
    },
    {
      title: "Readwise CLI",
      description: "A command-line tool to surface your best highlights from Readwise and turn them into daily inspiration.",
      tech: ["Python", "Typer", "SQLite", "Readwise API"],
      color: "#e8edf4",
      accent: "#2d4e8a",
    },
  ],
  contact: {
    email: "alex@example.com",
    github: "github.com/alexmorgan",
    linkedin: "linkedin.com/in/alexmorgan",
    twitter: "@alexmorgan_dev",
  },
};

export default portfolioData;
