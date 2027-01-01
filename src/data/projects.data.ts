import { getLogoUrl } from "@/lib/imagekit";

export type ProjectItem = {
  id: number;
  name: string;
  tags: string[];
  description: string;
  href: string;
  logo: string;
  logoAlt: string;
  imageFolder: string;
  imageAlt: string;
  previewImage: string;
  repoUrl: string;
  problem: string[];
  solution: string[];
  techStack: Record<string, string[]>;
  /** Present only after owner validation of the shared project facts. */
  structuredData?: { category?: string };
};

export const PROJECTS: ProjectItem[] = [
  // ID 1
  {
    id: 1,
    name: "QueryCraft",
    structuredData: { category: "Database tools" },
    tags: [
      "SQL", "NL-to-SQL", "SQL-Workspace", "Schema-Aware", "Data-Analysis", "Database-Tools", "Enterprise "
    ],
    description:
      "Browser-based SQL workspace for developers and analysts to ask questions in plain English and query connected MySQL databases or uploaded SQLite, SQL and CSV data.",
    href: "https://querycraft-ai.vercel.app/",
    imageFolder: "QueryCraft1",
    previewImage: "IMG1.png",
    imageAlt: "QueryCraft images",
    logo: getLogoUrl("logo1.png"),
    logoAlt: "QueryCraft logo",
    repoUrl: "https://github.com/SumitPatel-HQ/QueryCraft",
    problem: [
      "Writing complex SQL by hand is slow and error‑prone, especially for joins, aggregations, and unfamiliar schemas.",
      "Generic AI chatbots don’t know your real database schema, so they guess SQL that often breaks or feels unsafe to run on production.",
      "Developers end up context‑switching between docs, DB clients, and AI tools just to get one good query.",
      "There’s no single place where you can safely go from “question in English” to “trusted SQL on my real database” with full visibility."
    ],
    solution: [
      "Browser-based SQL workspace with live MySQL connections and server-side SQLite, SQL and CSV uploads.",
      "Turns plain-English questions into schema-aware SQL, executes queries and displays results.",
      "It gives you developer‑friendly tools like a schema browser, ER diagrams, history, and bookmarks around that AI‑generated SQL.",
      "Configurable Gemini, OpenAI and OpenRouter provider support."
    ],
    techStack: {
      Frontend: [
        "Next.js 16", "React 19", "TypeScript", "Tailwind CSS v4", "Framer Motion", "GSAP", "Recharts", "Zod", "Firebase"
      ],
      Backend: [
        "FastAPI", "SQLAlchemy 2", "Google GenAI", "Firebase Admin", "pandas"
      ],
      Database: ["PostgreSQL"]
    }
  },
  // ID 2
  {
    id: 2,
    name: "Sentira",
    structuredData: { category: "Media analysis" },
    tags: [
      "Video Analysis", "Sentiment Timelines", "Bias Analysis", "Experimental Trend Insights", "PDF Reports"
    ],
    description:
      "Browser-based video analysis workspace using Gemini for transcripts, sentiment timelines, character and bias analysis, experimental trend insights and PDF reports.",
    href: "https://sentira-io.vercel.app/",
    imageFolder: "Sentira1",
    previewImage: "IMG1.png",
    imageAlt: "Sentira images",
    logo: "Sentira",
    logoAlt: "Sentira logo",
    repoUrl: "https://github.com/SumitPatel-HQ/Sentira",
    problem: [
      "Passive social media consumption lacks emotional intelligence.",
      "No built-in fact-checking for misinformation.",
      "Hidden bias and manipulation go undetected.",
      "Cross-platform analysis requires manual effort.",
      "AI-generated content is hard to distinguish."
    ],
    solution: [
      "Video transcripts and sentiment timelines using Gemini.",
      "Character and bias analysis.",
      "Experimental trend insights and heuristic virality scoring.",
      "PDF report generation.",
    ],
    techStack: {
      Frontend: [
        "Next.js 16", "React 19", "TypeScript", "Tailwind CSS v4", "Framer Motion", "Recharts", "Clerk", "jsPDF"
      ],
      Backend: [
        "FastAPI", "Google Gemini AI", "OpenCV", "pytubefix", "Uvicorn"
      ],
}
  },
  //ID 3
  {
    id: 3,
    name: "Rosey",
    // Built by a team of four, including Sumit Patel as a contributing creator.
    structuredData: { category: "Sales outreach" },
    tags: ["Lead Generation","Sales Outreach","CRM Dashboard","Workflow Automation","AI-Powered Enrichment"],
    description:
      "Browser-based B2B outreach workspace for finding and enriching leads, building Gmail and WhatsApp campaign workflows, generating personalized messages with Gemini, and tracking campaign activity.",
    href: "https://rosey-workflow.vercel.app/",
    imageFolder: "Rosey1",
    previewImage: "IMG1.png",
    imageAlt: "Rosey images",
    logo: getLogoUrl("Logo3.png"),
    logoAlt: "Rosey logo",
    repoUrl: "https://github.com/SumitPatel-HQ/Rosey",
    problem: [
      "Manual outreach doesn't scale — personalizing for hundreds of leads is slow.",
      "Multi-channel follow-ups across Email + WhatsApp are hard to coordinate.",
      "Reply detection is manual — leads get spammed or ignored.",
      "No built-in compliance or sender warm-up — reputation damage is common.",
      "No unified tool for campaign design, AI personalization, and analytics."
    ],
    solution: [
      "Visual Workflow Builder — Drag-and-drop Email + WhatsApp campaign sequences.",
      "AI Content Generation — Gemini writes personalized emails and messages per lead.",
      "Lead Discovery and Enrichment — Tavily lead search, Jina website retrieval and optional Exa research for personalization hooks.",
      "Reply Handling — Workflow-based reply checks and conditional automatic email replies using product and campaign context.",
      "Outreach Controls — Unsubscribe handling, suppression checks, configurable mailing-address footers, warm-up schedules and sending limits.",
      "Campaign Analytics — Periodically refreshed campaign activity, reply rates, recorded deliverability events and heuristic health scores."
    ],
    techStack: {
      Frontend: [
        "Next.js 16", "React 19", "TypeScript", "Tailwind CSS v4", "shadcn/ui", "Clerk", "GSAP", "React Flow", "Recharts"
      ],
      Backend: [
        "Node.js Worker (polling loop)", "Gmail API (googleapis)", "@whiskeysockets/baileys", "Gemini API (openai SDK)", "Tavily", "Exa", "Jina Reader"
      ],
      Database: ["Supabase (PostgreSQL)"]
    }
  },
  // ID 4
  {
    id: 4,
    name: "ImaginaLab",
    structuredData: { category: "Image gallery" },
    tags: ["personal gallery", "wallpaper collection", "image browser", "ImageKit-backed content", "progressive loading"],
    description:
      "Browser-based personal image gallery with ImageKit delivery, responsive masonry and grid layouts, filename search, progressive loading and swipe-enabled image viewing.",
    href: "https://imaginalab.vercel.app/",
    imageFolder: "ImaginaLab",
    previewImage: "IMG1.png",
    imageAlt: "ImaginaLab images",
    logo: getLogoUrl("Logo4.png"),
    logoAlt: "ImaginaLab logo",
    repoUrl: "https://github.com/SumitPatel-HQ/ImaginaLab",
    problem: [],
    solution: [
      "Displays images from ImageKit CDN in responsive masonry and grid layouts.",
      "Filename search, grid density controls and gallery shuffling.",
      "Smooth animations with GSAP and Framer Motion.",
      "Full-window image viewer with swipe navigation.",
      "Device- and connection-aware image transformation utilities.",
      "Progressive image loading with infinite scrolling."
    ],
    techStack: {
      Frontend: [
        "React 19", "Vite 8", "TypeScript 6","Tailwind CSS v4", "GSAP", "Framer Motion", "ImageKit.io"
      ]
    }
  },
  // ID 5
  {
    id: 5,
    name: "FixIt",
    structuredData: { category: "Electronics troubleshooting" },
    tags: ["AI Troubleshooting", "Electronics Repair", "Component Overlays", "Voice Guidance", "Safety Checks"],
    description:
      "Browser-based AI troubleshooting for electronic devices. Take or upload a photo, describe the issue, and get step-by-step guidance.",
    href: "https://fixit-lens.vercel.app/",
    imageFolder: "Fixit",
    previewImage: "IMG1.png",
    imageAlt: "FixIt images",
    logo: getLogoUrl("logo5.png"),
    logoAlt: "FixIt logo",
    repoUrl: "https://github.com/SumitPatel-HQ/FixIt-AI-Multi-Agent-Visual-Troubleshooting-Orchestrator",
    problem: [
      "Users lack technical expertise to diagnose and fix malfunctioning electronic devices.",
      "Troubleshooting requires Googling symptoms across multiple fragmented sources.",
      "Users struggle to visually identify specific device components.",
      "Generic search results don't flag safety risks like electrical shock or fire hazards.",
    ],
    solution: [
      "Take or upload a device photo and describe the issue to get AI-generated troubleshooting steps.",
      "Component overlays highlight relevant parts on the device photo.",
      "Safety warnings can replace DIY steps when the app flags a critical hazard.",
      "Gemini uses Google Search to ground guidance when relevant.",
      "Supported browsers offer voice input and spoken instructions."
    ],
    techStack: {
      Frontend: [
        "Next.js 16", "React 19", "TypeScript 5", "Tailwind CSS 4", "Framer Motion", "Clerk"
      ],
      Backend: [
        "FastAPI", "Uvicorn", "Google Gen AI SDK", "Pillow", "NumPy", "HTTPX"
      ]
    }
  },
  /*{
    id: 6,
    name: "EduInsight",
    tags: ["Health UX", "Service Design", "Data Visualization"],
    description:
      "Experience design for health insights with clearer activity narratives, habit loops, and user-first personalization.",
    href: "/work/fitbit-flow",
    imageFolder: "QueryCraft",
    imageAlt: "EduInsight images",
    logo: "fitbit",
    logoAlt: "EduInsight logo",
    repoUrl: "",
    problem: '',
    solution: "",
    techStack: {}
  },
  {
    id: 7,
    name: "Infinite Nature",
    tags: ["Immersive UI", "Visual Systems", "Interactive Storytelling"],
    description:
      "An immersive concept experience blending spatial storytelling and product interaction for a memorable brand moment.",
    href: "/work/infinite-nature",
    imageFolder: "QueryCraft",
    imageAlt: "Infinite Nature images",
    logo: "∞ Nature",
    logoAlt: "Infinite Nature logo",
    repoUrl: "",
    problem: '',
    solution: "",
    techStack: {}
  },
  */
];

// Using undefined or empty to trigger the high-performance, zero-latency 
// SVG noise implementation in the TextureOverlay component.
export const PROJECTS_TEXTURE_IMAGE = "";
