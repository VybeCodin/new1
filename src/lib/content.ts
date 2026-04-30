export type Service = {
  title: string;
  summary: string;
  detail: string;
  tags: string[];
};

export type Project = {
  slug: string;
  name: string;
  description: string;
  tags: string[];
  accent: string;
  href: string;
  publishedAt: string;
};

export const siteContent = {
  companyName: "SoBytes",
  title: "AI & Media Systems Wales",
  shortDescription:
    "AI-powered workflow solutions from South Wales. Transforming businesses with intelligent automation, cloud infrastructure, and modern development.",
  longDescription:
    "We build AI-powered workflows, streaming platforms, and custom software solutions for businesses across Wales and the UK.",
  heroEyebrow: "Based in South Wales",
  heroTitle: "AI systems. Built to work.",
  heroCopy:
    "SoBytes is a Cardiff studio building intelligent automation, cloud systems, streaming platforms, and modern digital products for businesses across Wales and the UK.",
  mission:
    "Our mission is simple: make powerful technology accessible. We believe every business deserves tools that were once only available to enterprise giants. AI is not a buzzword to us. It is how we help teams work smarter, ship faster, and remove friction from the work that matters.",
  about:
    "Based in Cardiff, we have been helping businesses harness the power of technology since 2014. From cloud infrastructure to AI-powered automation, we build solutions that actually work.",
  location: "Cardiff, South Wales",
  address: "24 Windsor Road, Barry, Wales, CF62 7AW",
  companyNumber: "08266291",
  email: "hello@sobytes.com",
  founded: "2014",
  technologies: ["AWS", "Next.js", "React", "Firebase", "Vercel"],
  stats: [
    { value: "10+", label: "Years experience" },
    { value: "50+", label: "Projects delivered" },
    { value: "100%", label: "Client satisfaction" },
  ],
  principles: [
    {
      title: "Innovation first",
      body: "We embrace AI and emerging technologies to deliver solutions that feel ahead of the curve, not behind it.",
    },
    {
      title: "Quality crafted",
      body: "Every project is built with attention to detail, durable engineering practices, and a sharp eye for user experience.",
    },
    {
      title: "Partnership focused",
      body: "We work alongside clients, not at arm's length. The best outcomes come from clear collaboration and honest problem-solving.",
    },
  ],
} as const;

export const services: Service[] = [
  {
    title: "AI Integration & Automation",
    summary: "Streamline workflows with intelligent automation tailored to the way your business actually operates.",
    detail:
      "We design practical AI systems that reduce repetitive manual work, connect fragmented processes, and create measurable efficiency gains across teams.",
    tags: ["Workflow design", "AI copilots", "Business automation"],
  },
  {
    title: "Cloud Solutions",
    summary: "Secure, scalable AWS architecture built for growth, resilience, and operational clarity.",
    detail:
      "From greenfield infrastructure to modernization, we help teams move faster with cost-aware cloud foundations, deployment workflows, and platform guidance.",
    tags: ["AWS", "Infrastructure", "Scalability"],
  },
  {
    title: "Web Development",
    summary: "Modern websites and web applications built with performance, accessibility, and brand presence in mind.",
    detail:
      "We ship polished digital experiences with strong information architecture, clean front-end systems, and production-grade full-stack delivery.",
    tags: ["Next.js", "React", "Vercel"],
  },
  {
    title: "Mobile App Development",
    summary: "Native iOS and cross-platform products designed to feel intuitive from the first interaction.",
    detail:
      "We build mobile experiences that balance technical robustness with a clear product point of view, from early prototypes to launch-ready applications.",
    tags: ["iOS", "Cross-platform", "UX"],
  },
  {
    title: "Video Streaming",
    summary: "End-to-end media workflows for Roku, Fire TV, mobile, and the web.",
    detail:
      "Our streaming work covers encoding pipelines, HLS and DASH delivery, analytics, and cross-platform playback systems built to scale reliably.",
    tags: ["HLS", "DASH", "Analytics"],
  },
  {
    title: "Brand & Identity",
    summary: "Distinctive visual systems that support credibility, consistency, and long-term growth.",
    detail:
      "We shape brand foundations that connect product, design, and communication so every touchpoint feels deliberate and recognizably yours.",
    tags: ["Identity", "Design systems", "Direction"],
  },
];

export const projects: Project[] = [
  {
    slug: "vybe-coding",
    name: "Vybe Coding",
    description:
      "Mobile and desktop terminal app with AI-powered voice commands, safety analysis, and remote server management.",
    tags: ["iOS", "macOS", "Swift", "AI", "SSH"],
    accent: "from-rose-500 via-pink-500 to-orange-400",
    href: "https://sobytes.com/projects/vybe-coding",
    publishedAt: "2025-01-01",
  },
  {
    slug: "otnet",
    name: "OTNet",
    description:
      "Professional video encoding platform with HLS/DASH output, DRM support, and multi-platform player.",
    tags: ["Video", "Encoding", "Next.js", "Electron", "AWS"],
    accent: "from-sky-500 via-cyan-500 to-blue-700",
    href: "https://sobytes.com/projects/otnet",
    publishedAt: "2024-01-15",
  },
  {
    slug: "audibase",
    name: "Audibase",
    description:
      "Audio management and streaming platform for creators and businesses.",
    tags: ["Audio", "Streaming", "Next.js", "API"],
    accent: "from-violet-500 via-purple-500 to-fuchsia-600",
    href: "https://sobytes.com/projects/audibase",
    publishedAt: "2024-02-20",
  },
  {
    slug: "world-news-translate",
    name: "World News Translate",
    description:
      "Global news app with real-time translation powered by Google Translate. Read news from any country in your language.",
    tags: ["iOS", "News", "Translation", "Google Translate", "Mobile"],
    accent: "from-blue-500 via-indigo-500 to-sky-600",
    href: "https://sobytes.com/projects/world-news-translate",
    publishedAt: "2018-06-01",
  },
  {
    slug: "yt-streamer",
    name: "YT Streamer iOS",
    description:
      "Mobile live streaming application enabling creators to broadcast directly to YouTube.",
    tags: ["iOS", "Swift", "Streaming", "Mobile"],
    accent: "from-red-500 via-rose-500 to-orange-500",
    href: "https://sobytes.com/projects/yt-streamer",
    publishedAt: "2019-03-10",
  },
  {
    slug: "tvprober",
    name: "TVProber",
    description:
      "Smart TV remote debugging and development tool. Deploy, inspect, and debug LG WebOS and Samsung Tizen apps from your desktop.",
    tags: ["Electron", "macOS", "WebRTC", "Smart TV", "LG WebOS", "Samsung Tizen"],
    accent: "from-emerald-500 via-teal-500 to-cyan-600",
    href: "https://sobytes.com/projects/tvprober",
    publishedAt: "2026-03-19",
  },
  {
    slug: "cubr-3d",
    name: "Cubr 3D",
    description:
      "Beautifully crafted 3D puzzle cube simulator with realistic controls, challenge mode, leaderboard, and built-in solving algorithms.",
    tags: ["iOS", "Swift", "SceneKit", "3D", "Puzzle", "Game"],
    accent: "from-amber-400 via-orange-500 to-red-500",
    href: "https://sobytes.com/projects/cubr-3d",
    publishedAt: "2026-04-12",
  },
  {
    slug: "boomerang-tv",
    name: "Boomerang TV",
    description:
      "Complete brand identity and web presence for a Cardiff-based production company.",
    tags: ["Branding", "Web Design", "Cardiff"],
    accent: "from-slate-600 via-slate-700 to-slate-900",
    href: "https://sobytes.com/projects/boomerang-tv",
    publishedAt: "2020-11-20",
  },
];

export function getProjectBySlug(slug: string) {
  return projects.find((project) => project.slug === slug);
}

export const processSteps = [
  {
    title: "Clarify the problem",
    body: "We start by reducing ambiguity. The right technical solution only appears once the business problem is framed properly.",
  },
  {
    title: "Design the system",
    body: "Architecture, workflows, product structure, and interface decisions are handled as one connected system rather than separate tracks.",
  },
  {
    title: "Ship with discipline",
    body: "We deliver production-ready work with clean implementation, reviewable milestones, and a clear path to launch and iteration.",
  },
];

export const contactDetails = [
  { label: "Email", value: siteContent.email, href: `mailto:${siteContent.email}` },
  { label: "Location", value: siteContent.location, href: "https://maps.google.com/?q=Cardiff,South+Wales" },
  { label: "Registered Office", value: siteContent.address, href: "https://sobytes.com/" },
];
