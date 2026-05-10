import { createFileRoute } from "@tanstack/react-router";
import { ServiceTemplate, type ServiceContent } from "@/components/site/service-template";

export const Route = createFileRoute("/services/ui-ux")({
  head: () => ({ meta: [
    { title: "UI/UX Design — G-Bytes" },
    { name: "description", content: "Research-driven product design and brand systems that scale." },
    { property: "og:title", content: "UI/UX Design — G-Bytes" },
    { property: "og:description", content: "Research-driven product design and brand systems that scale." },
  ]}),
  component: Page,
});

const CONTENT: ServiceContent = {
  eyebrow: "UI/UX Design",
  title: <>Design that earns trust and drives conversion</>,
  sub: "Research-driven product design and brand systems that scale.",
  intro: "Beautiful is the baseline. Our design work is engineered to drive measurable outcomes — activation, retention, revenue.",
  features: [
  {
    "title": "Discovery & research",
    "desc": "User interviews, journey maps and competitive teardowns."
  },
  {
    "title": "Wireframes & flows",
    "desc": "Clickable prototypes you can validate before code."
  },
  {
    "title": "Visual design",
    "desc": "Premium UI with thoughtful motion and micro-interactions."
  },
  {
    "title": "Design systems",
    "desc": "Tokens, components and documentation that scale teams."
  },
  {
    "title": "Brand identity",
    "desc": "Logos, type, color and voice that hang together."
  },
  {
    "title": "Handoff",
    "desc": "Engineering-ready specs in Figma — zero ambiguity."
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
  stack: ["Figma","Framer","Rive","Lottie","Adobe Illustrator"],
};

function Page() { return <ServiceTemplate c={CONTENT} />; }
