export interface Project {
  name: string;
  url?: string;
  blurb: string;
  stack: string;
  /** Anchor on /resume with a video walkthrough, if there is one. */
  demo?: string;
}

export const projects: Project[] = [
  {
    name: "10kTasks",
    url: "https://10ktasks.com",
    blurb: "Real-time WebRTC body-doubling platform, shipped as a web app and a ~3.2 MB Windows client.",
    stack: "React · TypeScript · Tauri 2 / Rust · LiveKit · Supabase",
  },
  {
    name: "Storyboard Engine",
    blurb: "AI story-to-video pipeline with a local review studio: TTS, GPU renders, and 1080p video output.",
    stack: "Python · FastAPI · React · ComfyUI · RunPod · FFmpeg",
  },
  {
    name: "Blockit",
    url: "https://chromewebstore.google.com/detail/blockit-time-blocking/hgoeelahkegphefndkijgcdifennoacl",
    blurb: "Time-blocking side panel for Chrome, with timers that survive MV3 service-worker sleep.",
    stack: "React · Zustand · Tailwind CSS · Chrome MV3",
  },
  {
    name: "Extension Explorer",
    url: "https://github.com/rahulmehta53/extension-explorer",
    blurb: "Playwright sandbox for MV3 extensions with a Shadow DOM style extractor and React lab.",
    stack: "React 19 · Express 5 · Playwright · Tailwind CSS",
    demo: "/resume#demos",
  },
];

export const alsoShipped: { name: string; url: string }[] = [
  { name: "GlideScape", url: "https://glidescape.vercel.app" },
  {
    name: "YouTube Content Filter",
    url: "https://chromewebstore.google.com/detail/youtube-content-filter/mmljiknbgchgaodppfollibfkagagoja",
  },
  {
    name: "Chat Notifier",
    url: "https://chromewebstore.google.com/detail/chat-notifier/lamlbnlkecghnggbkfdhjckfinolpmgk",
  },
  { name: "Vantage", url: "https://github.com/rahulmehta53/vantage-newtab" },
];
