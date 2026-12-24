import YuvaAiGuide from "../../pages/YuvaAiGuide.jsx";
import JobMarketCertificatesGuide from "../../pages/JobMarketCertificatesGuide.jsx";
import ExamAnalyzerGuide from "../../pages/ExamAnalyzerGuide.jsx";
import OpenJarvisGuide from "../../pages/OpenJarvisGuide.jsx";
import WifiFixGuide from "../../pages/WifiFixGuide.jsx";
import ClipForgeGuide from "../../pages/ClipForgeGuide.jsx";
import FounderSkillGuide from "../../pages/FounderSkillGuide.jsx";
import CertificatesGuide from "../../pages/CertificatesGuide.jsx";
import MarkItDownGuide from "../../pages/MarkItDownGuide.jsx";
import ClaudeSeoGuide from "../../pages/ClaudeSeoGuide.jsx";
import VideoEffectsGuide from "../../pages/VideoEffectsGuide.jsx";
import DayTraderGuide from "../../pages/DayTraderGuide.jsx";

// Every guide on the site, newest first. Adding one here creates its route (App.jsx) and its homepage card.
export const GUIDES = [
  {
    path: "/yuva-ai-for-all-course",
    Page: YuvaAiGuide,
    tag: "Career",
    title: "YUVA AI for All: Course Details, Languages and Certificate",
    dek: "What the Government of India's free AI course covers, how long it takes, which languages it comes in and which certificate each official site gives.",
    meta: "December 24, 2026 · 4 min read",
  },
  {
    path: "/free-certificates-2027-job-market",
    Page: JobMarketCertificatesGuide,
    tag: "Career",
    title:
      "3 Free Certificates to Strengthen Your Resume for the 2027 Job Market",
    dek: "Free training in AI, data analytics and cyber security from EY, Microsoft and Deloitte, with direct links, time estimates and resume lines to copy.",
    meta: "December 22, 2026 · 8 min read",
  },
  {
    path: "/exam-paper-analyzer-prompt",
    Page: ExamAnalyzerGuide,
    tag: "AI",
    title:
      "Exam Paper Analyzer: Find Your Likely Exam Questions with One ChatGPT Prompt (2026)",
    dek: "Upload 7 years of old question papers, paste one prompt, and get likely questions, marks per chapter and a revision plan, with the years as proof.",
    meta: "December 21, 2026 · 7 min read",
  },
  {
    path: "/openjarvis-guide",
    Page: OpenJarvisGuide,
    tag: "AI",
    title:
      "OpenJarvis Guide: Run Your Own Private AI Assistant on Your Computer (2026)",
    dek: "Stanford's free, open-source assistant that runs AI on your own machine. Install it with one Claude prompt or a desktop download, then put it to work.",
    meta: "November 17, 2026 · 10 min read",
  },
  {
    path: "/claude-wifi-fix-prompt",
    Page: WifiFixGuide,
    tag: "AI",
    title: "Slow WiFi? One Claude Prompt That Finds Why and Fixes It (2026)",
    dek: "Copy one prompt into Claude: it tests your speed, checks your computer, router, signal and neighbours, then fixes what it finds after you say yes.",
    meta: "November 16, 2026 · 6 min read",
  },
  {
    path: "/claude-clip-forge-skill",
    Page: ClipForgeGuide,
    tag: "AI",
    title:
      "ClipForge Guide: Turn Any YouTube Video into Edited Shorts with Claude (2026)",
    dek: "Paste a link, pick your favourite moments, get vertical clips that look edited. Install the free ClipForge skill for Shorts, Reels and TikTok.",
    meta: "November 13, 2026 · 8 min read",
  },
  {
    path: "/claude-founder-skill",
    Page: FounderSkillGuide,
    tag: "AI",
    title:
      "Founder Skill Guide: Test Your Business Idea with 11 Free Claude Skills (2026)",
    dek: "A board of directors, a CFO and a 100-buyer consumer panel inside Claude. Install the free Founder skill pack and test your idea before you launch.",
    meta: "November 12, 2026 · 9 min read",
  },
  {
    path: "/free-ai-certificates",
    Page: CertificatesGuide,
    tag: "Career",
    title: "15 Free AI and Tech Certificates to Add to Your Resume (2026)",
    dek: "Free courses and certificates from Anthropic, NVIDIA, Google, Microsoft, AWS, IBM and more, with what each one gives you and where to sign up.",
    meta: "November 11, 2026 · 9 min read",
  },
  {
    path: "/markitdown-guide",
    Page: MarkItDownGuide,
    tag: "AI",
    title:
      "MarkItDown Guide: Save Claude Tokens by Turning Files into Markdown (2026)",
    dek: "Turn PDFs, Word, PowerPoint and Excel files into lean Markdown with Microsoft's free MarkItDown, so Claude reads less and your usage goes further.",
    meta: "November 10, 2026 · 7 min read",
  },
  {
    path: "/claude-seo-skill",
    Page: ClaudeSeoGuide,
    tag: "AI",
    title: "Claude SEO Skill: Run a Full Website Audit Inside Claude (2026)",
    dek: "A free Claude Code skill for SEO audits, technical SEO and AI search optimisation. One /seo command gives you a prioritised roadmap of what to fix.",
    meta: "November 9, 2026 · 5 min read",
  },
  {
    path: "/claude-video-effects-skill",
    Page: VideoEffectsGuide,
    tag: "AI",
    title:
      "51 Video Effects for Claude: Install the /effects Skill Free (2026)",
    dek: "A free Claude Code skill that adds 51 visual effects to your talking-head videos, with your original audio kept.",
    meta: "November 8, 2026 · 6 min read",
  },
  {
    path: "/claude-day-trader-skill-setup-guide",
    Page: DayTraderGuide,
    tag: "AI",
    title:
      "Claude Day Trader Skill Setup Guide: Install All 11 Skills Free (2026)",
    dek: "A step-by-step setup guide for the free Day Trader skill pack: 11 Claude skills including the Time Machine, installed in about 5 minutes.",
    meta: "October 26, 2026 · 10 min read",
  },
];
