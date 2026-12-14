import type { ThumbKey } from '@/components/ui/Thumbs'

export const NAV = [
  { href: '/', label: 'Home' },
  { href: '/projects', label: 'Projects' },
  { href: '/about', label: 'About' },
  { href: '/studio', label: 'Studio' },
  { href: '/contact', label: 'Contact' },
] as const

export const PAGE_LABEL: Record<string, string> = Object.fromEntries(NAV.map((n) => [n.href, n.label]))

/** Skills shown in the landing-page dock. `icon` is a key of ICONS. */
export const DOCK_SKILLS = [
  { name: 'Python', icon: 'Python', color: '#3776AB' },
  { name: 'C++', icon: 'C++', color: '#00599C' },
  { name: 'JavaScript', icon: 'JavaScript', color: '#F7DF1E' },
  { name: 'LangChain', icon: 'LangChain', color: '#1C3C3C' },
  { name: 'LangGraph', icon: 'LangGraph', color: '#1C3C3C' },
  { name: 'MCP', icon: 'MCP', color: '#1a1a1a' },
  { name: 'PyTorch', icon: 'PyTorch', color: '#EE4C2C' },
  { name: 'Flask', icon: 'Flask', color: '#222222' },
  { name: 'Docker', icon: 'Docker', color: '#2496ED' },
  { name: 'Neo4j', icon: 'Neo4j', color: '#4581C3' },
]

/** Names (ICONS keys) scrolling in the marquee under the project folder. */
export const TECH_MARQUEE = [
  'Python', 'C++', 'JavaScript', 'LangChain', 'LangGraph', 'MCP', 'PyTorch', 'Flask', 'Docker', 'Neo4j', 'Hugging Face',
  'Ollama', 'Streamlit', 'Git', 'GitHub', 'Linux', 'Pandas', 'NumPy', 'scikit-learn', 'Qdrant', 'HTML5', 'CSS3',
]

export type Project = {
  title: string
  short: string
  year: string
  hue: number
  tech: string[]
  thumb: ThumbKey
  bullets: string[]
  repo: string | null
}

export const PROJECTS: Project[] = [
  {
    title: 'Local Agentic RAG Assistant',
    short: 'Chat with your PDF, TXT and Markdown files using local Ollama models.',
    year: 'Nov 2026',
    hue: 165,
    tech: ['LangChain', 'DeepAgents', 'ChromaDB'],
    thumb: 'rag',
    bullets: [
      'Streamlit app that answers questions over uploaded PDF, TXT and Markdown files using local Ollama models.',
      'Persistent ChromaDB index; SHA-256 hashing skips re-embedding unchanged files.',
      'DeepAgents subagents analyse retrieved passages before their findings are combined into an answer.',
    ],
    repo: 'https://github.com/Adityarific/Rag-Studio',
  },
  {
    title: 'YT Transcript Summarizer',
    short: 'Chrome extension that exports transcripts and writes five-point summaries.',
    year: 'Jun 2026',
    hue: 5,
    tech: ['Flask', 'LangChain', 'Chrome MV3'],
    thumb: 'yt',
    bullets: [
      'Manifest V3 Chrome extension plus Flask REST backend that fetches a video’s transcript and exports it as a text file.',
      'Five-point video summaries from a Gemma model through LangChain’s Hugging Face integration.',
    ],
    repo: 'https://github.com/Adityarific/YT-Transcript-Extention',
  },
  {
    title: 'Plant Disease Detection',
    short: 'Spots crop leaf diseases from photos, with a multilingual chatbot.',
    year: '—',
    hue: 125,
    tech: ['PyTorch', 'MobileNetV2', 'Flask'],
    thumb: 'leaf',
    bullets: [
      'Image classifier built with PyTorch and MobileNetV2 to identify plant diseases from crop images (Kaggle dataset).',
      'Flask API for model inference with a multilingual chatbot for disease information and recommendations.',
    ],
    repo: null,
  },
  {
    title: 'CodeAtlas',
    short: 'Code intelligence agent over a repo knowledge graph, with human approval.',
    year: 'Oct 2026 – Mar 2027',
    hue: 250,
    tech: ['LangGraph', 'MCP', 'Neo4j'],
    thumb: 'graph',
    bullets: [
      'B.Tech major project: answers questions about Python repositories from a code knowledge graph, with one LangGraph agent and three MCP tool servers.',
      'Human approval gate for every code change; tests run in an isolated Docker sandbox.',
      'Evaluated against keyword, vector, and vector-plus-graph retrieval baselines.',
    ],
    repo: null,
  },
]

export const SOCIALS = [
  { label: 'GitHub', icon: 'github', href: 'https://github.com/Adityarific' },
  { label: 'LinkedIn', icon: 'linkedin', href: 'https://www.linkedin.com/in/aditya-gupta-cs' },
  { label: 'LeetCode', icon: 'leetcode', href: 'https://leetcode.com/u/aditya250406' },
  { label: 'Email', icon: 'mail', href: 'mailto:adityagupta250406@gmail.com' },
]

export type Row = [string, string, string]
export const RECORD_ROWS: Row[] = [
  ['INSTITUTION', 'ROLE', 'YEAR'],
  ['Pranveer Singh Institute of Technology', 'B.Tech CSE (AIML)', '2024–2028'],
  ['Kendriya Vidyalaya IIT Kanpur', 'Class XII, CBSE', '2024'],
  ['Web development firm', 'Founder (getting started)', 'Present'],
]

export const ACHIEVEMENT_ROWS: Row[] = [
  ['AWARDS & EVENTS', '', ''],
  ['Google Arcade', 'Top-tier reward', ''],
  ['Pro-Tech (college technical competition)', 'Finalist', ''],
  ['Smart India Hackathon', 'Participant', ''],
  ['18th National Scout and Guide Jamboree', 'Attended', 'Rohat, Pali, Rajasthan'],
  ['PROBLEM SOLVING', '', ''],
  ['LeetCode', '400+ problems solved', ''],
  ['CERTIFICATIONS', '', ''],
  ['Model Context Protocol: Advanced Topics', 'Anthropic', ''],
  ['AWS Cloud Technical Essentials', 'Amazon Web Services', ''],
  ['Generative AI with Large Language Models', 'DeepLearning.AI', ''],
]

export const ABOUT_PARAGRAPHS = [
  'I’m Aditya Gupta, a third-year B.Tech student in Computer Science and Engineering (AIML) at PSIT Kanpur. I build retrieval-augmented generation (RAG) and agentic AI applications with Python, LangChain and LangGraph.',
  'Right now I’m working on CodeAtlas, my B.Tech major project: an agent that answers questions about Python repositories from a code knowledge graph, with a human approval gate for every code change. I’m also starting a web development firm for local businesses.',
  'I’m based in Kanpur, India, and I’m looking for AI/ML and software engineering internships. If something here sparks an idea, say hello.',
]

/* ---------------- Wall of Fame ----------------
 * url:   the public "verify" / credential link (leave '' to show no link)
 * image: optional picture in public/images/badges/ (e.g. '/images/badges/aws.png')
 */
export type Fame = { title: string; issuer?: string; url: string; image?: string }

export const CERTIFICATES: Fame[] = [
  { title: 'Model Context Protocol: Advanced Topics', issuer: 'Anthropic', url: '' },
  { title: 'AWS Cloud Technical Essentials', issuer: 'Amazon Web Services', url: '' },
  { title: 'Generative AI with Large Language Models', issuer: 'DeepLearning.AI', url: '' },
]

/** Public Google Skills (Cloud Skills Boost) profile: every badge is listed there. */
export const GOOGLE_PROFILE = ''

/** Individual Google skill badges. Add one entry per badge you want shown as a tile. */
export const GOOGLE_BADGES: Fame[] = []

export const LEETCODE_USER = 'aditya250406'
export const LEETCODE_URL = `https://leetcode.com/u/${LEETCODE_USER}`

export const EMAIL = 'adityagupta250406@gmail.com'
