import { createFileRoute } from "@tanstack/react-router";
import { PageHero, Section, SectionHeader } from "@/components/site/sections";
import { ArrowRight, MapPin, Briefcase } from "lucide-react";

export const Route = createFileRoute("/careers")({
  head: () => ({ meta: [
    { title: "Careers — G-Bytes" },
    { name: "description", content: "Join a senior software studio working on premium products." },
    { property: "og:title", content: "Careers at G-Bytes" },
    { property: "og:description", content: "Open roles for engineers, designers and operators." },
  ]}),
  component: Careers,
});

const roles = [
  { title: "Senior Full-Stack Engineer", loc: "Remote / Rajasthan", type: "Full-time" },
  { title: "Lead Mobile Engineer (Flutter)", loc: "Remote", type: "Full-time" },
  { title: "Product Designer", loc: "Hybrid · Jaipur", type: "Full-time" },
  { title: "AI Engineer", loc: "Remote", type: "Full-time" },
  { title: "DevOps / SRE", loc: "Remote", type: "Contract" },
  { title: "Engineering Intern", loc: "On-site · Jaipur", type: "Internship" },
];

function Careers() {
  return (
    <>
      <PageHero
        eyebrow="Careers"
        title={<>Build with <span className="gradient-text">people you respect</span></>}
        sub="We're a small, senior team. We pay well, ship great work and treat each other like adults."
      />
      <Section className="pt-0">
        <SectionHeader eyebrow="Open roles" title="Currently hiring" />
        <div className="reveal mt-12 space-y-3">
          {roles.map((r) => (
            <a key={r.title} href="#" className="group flex items-center justify-between rounded-2xl border border-border bg-card/40 p-6 glow-hover">
              <div>
                <h3 className="font-display text-lg font-semibold">{r.title}</h3>
                <div className="mt-1 flex items-center gap-4 text-xs text-muted-foreground">
                  <span className="inline-flex items-center gap-1"><MapPin className="h-3 w-3" /> {r.loc}</span>
                  <span className="inline-flex items-center gap-1"><Briefcase className="h-3 w-3" /> {r.type}</span>
                </div>
              </div>
              <ArrowRight className="h-5 w-5 opacity-60 group-hover:opacity-100 group-hover:translate-x-1 transition" />
            </a>
          ))}
        </div>
      </Section>
    </>
  );
}
