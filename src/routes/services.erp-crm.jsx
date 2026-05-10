import { ServiceTemplate } from "@/components/site/service-template";
const CONTENT = {
  eyebrow: "ERP / CRM Systems",
  title: <>ERP and CRM built around your real workflow</>,
  sub: "Custom ERP and CRM platforms tailored to how your business actually operates.",
  intro: "Off-the-shelf systems force your team to bend. We build software that fits your process \u2014 and grows with it.",
  features: [
    {
      "title": "Tailored modules",
      "desc": "Sales, inventory, finance, HR \u2014 only what you need, designed for you."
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
  stack: ["Laravel", "Node.js", "Postgres", "MySQL", "Redis", "Docker", "React"]
};
function Page() {
  return <ServiceTemplate c={CONTENT} />;
}

export default Page;
