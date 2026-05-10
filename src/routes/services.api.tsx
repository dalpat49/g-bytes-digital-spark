import { createFileRoute } from "@tanstack/react-router";
import { ServiceTemplate, type ServiceContent } from "@/components/site/service-template";

export const Route = createFileRoute("/services/api")({
  head: () => ({ meta: [
    { title: "API Integration — G-Bytes" },
    { name: "description", content: "REST, GraphQL and event-driven APIs — designed, built and documented properly." },
    { property: "og:title", content: "API Integration — G-Bytes" },
    { property: "og:description", content: "REST, GraphQL and event-driven APIs — designed, built and documented properly." },
  ]}),
  component: Page,
});

const CONTENT: ServiceContent = {
  eyebrow: "API Integration",
  title: <>APIs that are a joy to use</>,
  sub: "REST, GraphQL and event-driven APIs — designed, built and documented properly.",
  intro: "Whether you need a public API for partners or internal services for your apps, we ship interfaces engineers love.",
  features: [
  {
    "title": "Schema-first",
    "desc": "OpenAPI / GraphQL schemas drive clients, docs and tests."
  },
  {
    "title": "Auth & rate limits",
    "desc": "OAuth, API keys, JWT and per-tier quotas."
  },
  {
    "title": "Webhooks",
    "desc": "Reliable delivery with retries, signing and a dashboard."
  },
  {
    "title": "Docs",
    "desc": "Interactive docs your developers actually read."
  },
  {
    "title": "SDKs",
    "desc": "Generated TypeScript, Python and Go SDKs."
  },
  {
    "title": "Observability",
    "desc": "Tracing, metrics and structured logs out of the box."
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
  stack: ["Node.js","NestJS","Hono","FastAPI","GraphQL","Postgres","Redis","Kafka"],
};

function Page() { return <ServiceTemplate c={CONTENT} />; }
