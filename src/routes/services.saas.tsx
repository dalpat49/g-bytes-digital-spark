import { createFileRoute } from "@tanstack/react-router";
import { ServiceTemplate, type ServiceContent } from "@/components/site/service-template";

export const Route = createFileRoute("/services/saas")({
  head: () => ({ meta: [
    { title: "SaaS Development — G-Bytes" },
    { name: "description", content: "From auth and billing to dashboards and integrations — your SaaS, fully shipped." },
    { property: "og:title", content: "SaaS Development — G-Bytes" },
    { property: "og:description", content: "From auth and billing to dashboards and integrations — your SaaS, fully shipped." },
  ]}),
  component: Page,
});

const CONTENT: ServiceContent = {
  eyebrow: "SaaS Development",
  title: <>Multi-tenant SaaS products, end to end</>,
  sub: "From auth and billing to dashboards and integrations — your SaaS, fully shipped.",
  intro: "We've built dozens of SaaS platforms. We bring the playbook so you can focus on your customers.",
  features: [
  {
    "title": "Multi-tenant core",
    "desc": "Org/workspace primitives, roles and permissions baked in."
  },
  {
    "title": "Billing",
    "desc": "Stripe subscriptions, usage metering, invoices and dunning."
  },
  {
    "title": "Auth",
    "desc": "Email, social, SSO/SAML and SCIM provisioning when you need it."
  },
  {
    "title": "Admin & impersonation",
    "desc": "Internal tooling so support can actually help users."
  },
  {
    "title": "Onboarding",
    "desc": "Guided flows that turn signups into activated users."
  },
  {
    "title": "Compliance",
    "desc": "SOC 2 ready architecture from the start."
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
  stack: ["Next.js","TanStack","Stripe","Postgres","Prisma","Supabase","Cloudflare"],
};

function Page() { return <ServiceTemplate c={CONTENT} />; }
