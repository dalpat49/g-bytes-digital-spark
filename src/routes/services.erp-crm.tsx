import { createFileRoute } from "@tanstack/react-router";
import { ServiceTemplate, type ServiceContent } from "@/components/site/service-template";

export const Route = createFileRoute("/services/erp-crm")({
  head: () => ({ meta: [
    { title: "ERP / CRM Systems — G-Bytes" },
    { name: "description", content: "Custom ERP and CRM platforms tailored to how your business actually operates." },
    { property: "og:title", content: "ERP / CRM Systems — G-Bytes" },
    { property: "og:description", content: "Custom ERP and CRM platforms tailored to how your business actually operates." },
  ]}),
  component: Page,
});

const CONTENT: ServiceContent = {
  eyebrow: "ERP / CRM Systems",
  title: <>ERP and CRM built around your real workflow</>,
  sub: "Custom ERP and CRM platforms tailored to how your business actually operates.",
  intro: "Off-the-shelf systems force your team to bend. We build software that fits your process — and grows with it.",
  features: [
  {
    "title": "Tailored modules",
    "desc": "Sales, inventory, finance, HR — only what you need, designed for you."
  },
  {
    "title": "Realtime dashboards",
    "desc": "Live KPIs, drill-down reports and exportable analytics."
  },
  {
    "title": "Integrations",
    "desc": "Connect Tally, SAP, Zoho, accounting and shipping partners."
  },
  {
    "title": "Mobile-ready",
    "desc": "Field teams can update records from anywhere."
  },
  {
    "title": "Audit & permissions",
    "desc": "Granular roles, audit logs and approvals for compliance."
  },
  {
    "title": "Scalable",
    "desc": "Handles thousands of users and millions of records."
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
  stack: ["Laravel","Node.js","Postgres","MySQL","Redis","Docker","React"],
};

function Page() { return <ServiceTemplate c={CONTENT} />; }
