import { createFileRoute } from "@tanstack/react-router";
import { ServiceTemplate, type ServiceContent } from "@/components/site/service-template";

export const Route = createFileRoute("/services/web-development")({
  head: () => ({ meta: [
    { title: "Web Development — G-Bytes" },
    { name: "description", content: "Marketing sites, dashboards and full web apps engineered for speed, SEO and scale." },
    { property: "og:title", content: "Web Development — G-Bytes" },
    { property: "og:description", content: "Marketing sites, dashboards and full web apps engineered for speed, SEO and scale." },
  ]}),
  component: Page,
});

const CONTENT: ServiceContent = {
  eyebrow: "Web Development",
  title: <>Websites and web apps that load fast and convert</>,
  sub: "Marketing sites, dashboards and full web apps engineered for speed, SEO and scale.",
  intro: "From a tight landing page to a production web app, we build interfaces users enjoy and engineers love to extend.",
  features: [
  {
    "title": "Lightning-fast",
    "desc": "Sub-second LCP, crisp INP and rock-solid CLS — every project."
  },
  {
    "title": "Design system",
    "desc": "Reusable component libraries that scale beyond launch."
  },
  {
    "title": "SEO-ready",
    "desc": "Server rendering, structured data and content APIs out of the box."
  },
  {
    "title": "Accessibility",
    "desc": "WCAG 2.2 AA baseline, tested with real assistive tech."
  },
  {
    "title": "Edge-deployed",
    "desc": "Global CDN with smart caching and on-demand revalidation."
  },
  {
    "title": "Observability",
    "desc": "Web vitals, error tracking and analytics from day one."
  }
],
  process: [
  {
    "title": "Discover",
    "desc": "We map goals, users and constraints in a focused workshop."
  },
  {
    "title": "Design",
    "desc": "Wireframes, prototypes and a UI direction you sign off on."
  },
  {
    "title": "Build",
    "desc": "Senior engineers shipping in weekly demos with full transparency."
  },
  {
    "title": "Launch",
    "desc": "Cloud deploy, monitoring, training and a calm handover."
  }
],
  stack: ["React","Next.js","TanStack Start","Tailwind","TypeScript","Vite","Node.js","Vercel","AWS"],
};

function Page() { return <ServiceTemplate c={CONTENT} />; }
