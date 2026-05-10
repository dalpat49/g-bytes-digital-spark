import { createFileRoute } from "@tanstack/react-router";
import { ServiceTemplate, type ServiceContent } from "@/components/site/service-template";

export const Route = createFileRoute("/services/app-development")({
  head: () => ({ meta: [
    { title: "App Development — G-Bytes" },
    { name: "description", content: "iOS, Android and cross-platform apps built with Flutter and React Native." },
    { property: "og:title", content: "App Development — G-Bytes" },
    { property: "og:description", content: "iOS, Android and cross-platform apps built with Flutter and React Native." },
  ]}),
  component: Page,
});

const CONTENT: ServiceContent = {
  eyebrow: "App Development",
  title: <>Mobile apps that feel native on every device</>,
  sub: "iOS, Android and cross-platform apps built with Flutter and React Native.",
  intro: "We build mobile experiences that feel premium — smooth transitions, offline-first data and tight platform integration.",
  features: [
  {
    "title": "Cross-platform",
    "desc": "One codebase, beautiful native experience on iOS and Android."
  },
  {
    "title": "Offline-first",
    "desc": "Local-first sync so the app stays useful even on bad networks."
  },
  {
    "title": "Auth & payments",
    "desc": "Sign-in with Apple/Google, Stripe, IAP and subscription handling."
  },
  {
    "title": "Push & notifications",
    "desc": "FCM, APNs and in-app messaging with segmentation."
  },
  {
    "title": "Analytics",
    "desc": "Funnel tracking, attribution and revenue reporting."
  },
  {
    "title": "Store launch",
    "desc": "We handle App Store and Play submissions end to end."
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
  stack: ["Flutter","React Native","Swift","Kotlin","Firebase","Supabase","Sentry"],
};

function Page() { return <ServiceTemplate c={CONTENT} />; }
