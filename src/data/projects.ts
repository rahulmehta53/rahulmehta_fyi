export interface ProjectLink {
  label: string;
  href: string;
}

export interface ProjectVideo {
  /** Paths under public/, e.g. /assets/videos/foo.mp4 */
  mp4: string;
  webm?: string;
  poster: string;
  /** Short label shown on the card, e.g. "50s product tour" */
  label: string;
}

export interface Project {
  name: string;
  tagline: string;
  /** Small label next to the title, e.g. a year or where it ships. */
  meta: string;
  summary: string;
  highlights: string[];
  stack: string[];
  links: ProjectLink[];
  /** Projects with a video are shown as large demo cards on the home page. */
  video?: ProjectVideo;
}

export const projects: Project[] = [
  {
    name: "10kTasks",
    tagline: "Real-time WebRTC body-doubling platform",
    meta: "Live · Web + Windows",
    summary:
      "Match with someone in about two minutes, turn cameras on, and work side by side in quiet 25-minute sessions. One React codebase runs on the web and as a native Windows client.",
    highlights: [
      "Windows client in Tauri 2 / Rust (~3.2 MB installer): always-on-top sidebar, floating call widget, tray, deep-link auth, auto-updates.",
      "Self-hosted LiveKit SFU + TURN/TLS on a Hetzner VPS for firewall-resilient 1:1 rooms, with room JWTs from Supabase Edge Functions.",
      "No app server: PostgreSQL / Supabase writes go through SECURITY DEFINER RPCs behind RLS, with atomic matchmaking via FOR UPDATE SKIP LOCKED.",
    ],
    stack: ["TypeScript", "React", "Tauri 2", "Rust", "LiveKit", "Supabase", "Next.js"],
    links: [{ label: "10ktasks.com", href: "https://10ktasks.com" }],
    video: {
      mp4: "/assets/videos/10ktasks-tour.mp4",
      webm: "/assets/videos/10ktasks-tour.webm",
      poster: "/assets/videos/10ktasks-tour.jpg",
      label: "50s product tour",
    },
  },
  {
    name: "Storyboard Engine",
    tagline: "AI story-to-video pipeline & review studio",
    meta: "2026",
    summary:
      "Turns scripts into narrated 1080p video: Kokoro TTS audio, ComfyUI renders on RunPod GPUs, and FFmpeg assembly, with a local studio for reviewing and re-rendering panels.",
    highlights: [
      "630 panels / 86 minutes of video in ~1.5 GPU-hours, with swappable Qwen / FLUX backends and character anchoring.",
      "FastAPI + React QA studio backed by SQLite job queues, priority re-render lanes, and keyboard review.",
    ],
    stack: ["Python", "FastAPI", "React", "ComfyUI API", "RunPod", "FFmpeg"],
    links: [],
    video: {
      mp4: "/assets/videos/storyboard-engine.mp4",
      poster: "/assets/videos/storyboard-engine.jpg",
      label: "Studio walkthrough + Act 01 output",
    },
  },
  {
    name: "Blockit",
    tagline: "Time-blocking side panel for Chrome",
    meta: "Chrome Web Store",
    summary: "Plan your day in hourly blocks in a side panel that sits next to the tab you're working in.",
    highlights: [
      "Timers survive MV3 service-worker sleep via chrome.alarms, chrome.storage, and chrome.offscreen audio chimes.",
    ],
    stack: ["TypeScript", "React", "Zustand", "Tailwind CSS", "Chrome MV3"],
    links: [
      {
        label: "Chrome Web Store",
        href: "https://chromewebstore.google.com/detail/blockit-time-blocking/hgoeelahkegphefndkijgcdifennoacl",
      },
    ],
    video: {
      mp4: "/assets/videos/blockit.mp4",
      poster: "/assets/videos/blockit.jpg",
      label: "30s walkthrough",
    },
  },
  {
    name: "Extension Explorer",
    tagline: "Playwright extension sandbox & DOM style extractor",
    meta: "Public repo",
    summary:
      "A workspace for loading Chrome extensions in an isolated Playwright Chromium sandbox, inspecting computed CSS and DOM crops, and previewing extracted React components next to their JSX source.",
    highlights: [
      "Node.js / Express 5 + Playwright workbench that boots MV3 extensions in isolated Chromium profiles.",
      "Injected Shadow DOM extractor saves computed CSS, variables, and element crops into a React lab.",
    ],
    stack: ["React 19", "Vite", "Express 5", "Playwright", "Tailwind CSS", "Framer Motion"],
    links: [{ label: "GitHub", href: "https://github.com/rahulmehta53/extension-explorer" }],
    video: {
      mp4: "/assets/videos/extension-explorer.mp4",
      webm: "/assets/videos/extension-explorer.webm",
      poster: "/assets/videos/extension-explorer.jpg",
      label: "18s walkthrough",
    },
  },
];

export const alsoShipped: ProjectLink[] = [
  { label: "GlideScape", href: "https://glidescape.vercel.app" },
  {
    label: "YouTube Content Filter",
    href: "https://chromewebstore.google.com/detail/youtube-content-filter/mmljiknbgchgaodppfollibfkagagoja",
  },
  {
    label: "Chat Notifier",
    href: "https://chromewebstore.google.com/detail/chat-notifier/lamlbnlkecghnggbkfdhjckfinolpmgk",
  },
  { label: "Vantage", href: "https://github.com/rahulmehta53/vantage-newtab" },
];
