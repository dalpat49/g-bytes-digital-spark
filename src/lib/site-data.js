import {
  Code2,
  Smartphone,
  Palette,
  Plug,
  Boxes,
  Cloud,
  Bot,
  MessageSquare,
  Send,
  ShoppingCart,
  Database,
  Bug,
  RefreshCw,
  Search,
  Gauge,
  Server,
  Workflow,
  Monitor,
  Layers
} from "lucide-react";
export const services = [
  { slug: "web-development", title: "Web Development", desc: "High-performance, SEO-ready websites and web apps with delightful UX.", icon: Code2 },
  { slug: "app-development", title: "App Development", desc: "Native-feeling iOS, Android & cross-platform apps users love.", icon: Smartphone },
  { slug: "ui-ux", title: "UI/UX Design", desc: "Research-driven design systems that scale across products.", icon: Palette },
  { slug: "api", title: "API Development", desc: "Robust, well-documented REST & GraphQL APIs that just work.", icon: Plug },
  { slug: "custom-software", title: "Custom Software", desc: "Tailored systems built for your exact business workflows.", icon: Boxes },
  { slug: "saas", title: "SaaS Development", desc: "Multi-tenant SaaS platforms with auth, billing and analytics.", icon: Layers },
  { slug: "erp-crm", title: "ERP / CRM Systems", desc: "Custom ERP & CRM tailored to how your team actually works.", icon: Workflow },
  { slug: "desktop", title: "Desktop Applications", desc: "Cross-platform desktop apps with Electron & Tauri.", icon: Monitor },
  { slug: "ai", title: "AI Integrations", desc: "LLMs, RAG, agents and computer vision baked into your product.", icon: Bot },
  { slug: "whatsapp", title: "WhatsApp API", desc: "Conversational commerce & automation on WhatsApp Cloud API.", icon: MessageSquare },
  { slug: "telegram", title: "Telegram Integration", desc: "Bots, channels and mini-apps on the Telegram platform.", icon: Send },
  { slug: "ecommerce", title: "E-Commerce", desc: "Headless storefronts and Shopify-grade conversion systems.", icon: ShoppingCart },
  { slug: "cloud", title: "Cloud Solutions", desc: "AWS, GCP and Azure architectures that scale and stay secure.", icon: Cloud },
  { slug: "devops", title: "DevOps & Deployment", desc: "CI/CD, IaC and observability done right.", icon: Server },
  { slug: "maintenance", title: "Bug Fixing & Maintenance", desc: "Calm, predictable maintenance for your existing stack.", icon: Bug },
  { slug: "redesign", title: "Website Redesign", desc: "Modernize legacy sites without losing what works.", icon: RefreshCw },
  { slug: "seo", title: "SEO Optimization", desc: "Technical & content SEO that compounds month over month.", icon: Search },
  { slug: "performance", title: "Performance", desc: "Core Web Vitals, bundle diets and database tuning.", icon: Gauge },
  { slug: "hosting", title: "Hosting & Servers", desc: "Managed hosting with uptime SLAs and 24/7 monitoring.", icon: Database },
  { slug: "automation", title: "Automation", desc: "Workflow automation that gives your team time back.", icon: Workflow }
];
export const techStack = [
  "React",
  "Next.js",
  "Vue",
  "Laravel",
  "Node.js",
  "Electron",
  "Flutter",
  "Docker",
  "AWS",
  "MySQL",
  "MongoDB",
  "Firebase",
  "Redis",
  "Tailwind",
  "GSAP",
  "TypeScript",
  "Python",
  "Kubernetes"
];
export const stats = [
  { value: 120, suffix: "+", label: "Projects shipped" },
  { value: 48, suffix: "", label: "Happy clients" },
  { value: 12, suffix: "+", label: "Countries served" },
  { value: 99.9, suffix: "%", label: "Uptime delivered" }
];
export const projects = [
  { slug: "nova-erp", title: "Nova ERP", category: "ERP", tag: "Enterprise", color: "from-cyan-500 to-blue-600", desc: "End-to-end ERP for a 400-person logistics company." },
  { slug: "lumen-saas", title: "Lumen Analytics", category: "SaaS", tag: "Product", color: "from-fuchsia-500 to-purple-600", desc: "Multi-tenant analytics platform with realtime dashboards." },
  { slug: "pulse-shop", title: "Pulse Shop", category: "E-Commerce", tag: "Headless", color: "from-emerald-500 to-teal-600", desc: "Headless commerce on Next.js + Shopify Hydrogen." },
  { slug: "nimbus-ai", title: "Nimbus AI", category: "AI", tag: "RAG", color: "from-orange-500 to-rose-600", desc: "Domain-specific RAG copilot for a legal team." },
  { slug: "atlas-crm", title: "Atlas CRM", category: "CRM", tag: "B2B", color: "from-indigo-500 to-violet-600", desc: "Sales pipeline & automations for a 60-rep sales org." },
  { slug: "orbit-mobile", title: "Orbit Mobile", category: "Mobile", tag: "Flutter", color: "from-yellow-500 to-orange-500", desc: "Loyalty & rewards app with 250k MAU." }
];
export const testimonials = [
  { name: "Aarav Mehta", role: "CTO, Lumen Inc.", quote: "G-Bytes shipped our SaaS faster than any agency we've worked with. The quality is genuinely premium." },
  { name: "Priya Sharma", role: "Founder, Pulse Shop", quote: "From design to deploy in 6 weeks. Conversion is up 38% and our team finally enjoys the admin." },
  { name: "Daniel Cole", role: "Head of Product, Nimbus", quote: "Their AI work is on another level. They get the difference between a demo and a real product." },
  { name: "Maya Iyer", role: "COO, Nova Logistics", quote: "Replaced four legacy tools with one beautiful ERP. Worth every rupee." }
];
export const faqs = [
  { q: "How long does a typical project take?", a: "Most engagements ship a meaningful first release in 4\u20138 weeks. Larger SaaS or ERP builds run 3\u20136 months." },
  { q: "Do you work with startups or only enterprises?", a: "Both. We have dedicated tracks for early-stage startups and for established teams that need a senior partner." },
  { q: "What does pricing look like?", a: "We offer fixed-scope packages, retainer engagements and dedicated team models. See our pricing page or get a custom quote." },
  { q: "Will I own the code and IP?", a: "Yes. You own 100% of the source code, designs and IP from day one." },
  { q: "Do you provide ongoing maintenance?", a: "Yes \u2014 most clients move into a maintenance retainer once the initial build ships." }
];
export const pricing = [
  { name: "Starter", price: 1499, desc: "Perfect for landing pages and small marketing sites.", features: ["Up to 6 pages", "Custom design", "Responsive & SEO-ready", "2 weeks delivery", "30-day support"] },
  { name: "Growth", price: 4999, popular: true, desc: "For startups shipping a real product.", features: ["Custom web app", "Auth, payments, dashboards", "Cloud deployment", "6\u20138 weeks delivery", "90-day support", "Performance + SEO"] },
  { name: "Enterprise", price: null, desc: "Custom platforms, ERP, SaaS and AI products.", features: ["Dedicated team", "Architecture & DevOps", "SLA-backed support", "Compliance ready", "Quarterly roadmap", "Priority response"] }
];
export const blog = [
  { slug: "shipping-saas-fast", title: "How we ship a production SaaS in 8 weeks", excerpt: "A look inside our delivery playbook \u2014 scoping, design, build and launch.", date: "May 2, 2026", read: "6 min", tag: "Process" },
  { slug: "rag-that-works", title: "Building RAG that actually works in production", excerpt: "Most RAG demos fall apart in production. Here's how we make them reliable.", date: "Apr 18, 2026", read: "9 min", tag: "AI" },
  { slug: "core-web-vitals", title: "A pragmatic guide to Core Web Vitals in 2026", excerpt: "Concrete wins for LCP, INP and CLS without rewriting your stack.", date: "Apr 4, 2026", read: "7 min", tag: "Performance" }
];
