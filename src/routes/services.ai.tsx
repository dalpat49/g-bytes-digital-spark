import { createFileRoute } from "@tanstack/react-router";
import { ServiceTemplate, type ServiceContent } from "@/components/site/service-template";

export const Route = createFileRoute("/services/ai")({
  head: () => ({ meta: [
    { title: "AI Solutions — G-Bytes" },
    { name: "description", content: "RAG, agents, copilots and computer vision — built with the discipline of real engineering." },
    { property: "og:title", content: "AI Solutions — G-Bytes" },
    { property: "og:description", content: "RAG, agents, copilots and computer vision — built with the discipline of real engineering." },
  ]}),
  component: Page,
});

const CONTENT: ServiceContent = {
  eyebrow: "AI Solutions",
  title: <>AI integrations that ship to production</>,
  sub: "RAG, agents, copilots and computer vision — built with the discipline of real engineering.",
  intro: "We build AI features that survive contact with real users — evaluated, observable and cost-controlled.",
  features: [
  {
    "title": "RAG that works",
    "desc": "Hybrid retrieval, reranking and grounded answers with citations."
  },
  {
    "title": "Custom agents",
    "desc": "Tool-using agents with safe sandboxes and human-in-the-loop."
  },
  {
    "title": "Vision & OCR",
    "desc": "Document understanding, classification and extraction."
  },
  {
    "title": "Eval pipelines",
    "desc": "Automated evals so you ship improvements with confidence."
  },
  {
    "title": "Cost controls",
    "desc": "Caching, batching and model routing to keep bills sane."
  },
  {
    "title": "Privacy-first",
    "desc": "On-prem and VPC deployments when data can't leave your walls."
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
  stack: ["OpenAI","Anthropic","Llama","LangChain","Pinecone","pgvector","Python","FastAPI"],
};

function Page() { return <ServiceTemplate c={CONTENT} />; }
