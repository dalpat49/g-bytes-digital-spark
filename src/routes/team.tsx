import { createFileRoute } from "@tanstack/react-router";
import { PageHero, Section } from "@/components/site/sections";
import { Twitter, Linkedin, Github } from "lucide-react";

export const Route = createFileRoute("/team")({
  head: () => ({ meta: [
    { title: "Team — G-Bytes" },
    { name: "description", content: "Meet the senior engineers and designers behind G-Bytes." },
    { property: "og:title", content: "The G-Bytes team" },
    { property: "og:description", content: "Senior engineers and designers building world-class software." },
  ]}),
  component: Team,
});

const team = [
  { name: "Aarav Singh", role: "Founder & CEO", bio: "15+ years building software products. Previously CTO at two startups." },
  { name: "Riya Patel", role: "Head of Design", bio: "Design systems nerd. Loves typography and well-named CSS variables." },
  { name: "Karan Verma", role: "Lead Engineer", bio: "Distributed systems and cloud-native architectures." },
  { name: "Ishaan Reddy", role: "AI Lead", bio: "Ships RAG and agents that don't fall over in production." },
  { name: "Neha Kapoor", role: "Mobile Lead", bio: "Flutter and React Native specialist with 30+ shipped apps." },
  { name: "Vikram Joshi", role: "DevOps Engineer", bio: "Keeps the lights on. Loves a clean Terraform module." },
  { name: "Ananya Rao", role: "Product Designer", bio: "Research-driven designer focused on activation and retention." },
  { name: "Rohan Mehta", role: "Backend Engineer", bio: "API craftsperson. PostgreSQL whisperer." },
];

function Team() {
  return (
    <>
      <PageHero
        eyebrow="The team"
        title={<>Senior people. <span className="gradient-text">Real partners.</span></>}
        sub="No revolving door of juniors. The people you meet on day one are the people who ship your product."
      />
      <Section className="pt-0">
        <div className="reveal grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {team.map((m) => (
            <div key={m.name} className="group rounded-2xl border border-border bg-card/40 p-6 glow-hover">
              <div className="aspect-square rounded-xl gradient-primary grid place-items-center text-3xl font-display font-bold text-primary-foreground glow">
                {m.name.split(" ").map((n) => n[0]).join("")}
              </div>
              <h3 className="mt-4 font-display text-lg font-semibold">{m.name}</h3>
              <p className="text-sm text-[var(--neon)]">{m.role}</p>
              <p className="mt-2 text-sm text-muted-foreground">{m.bio}</p>
              <div className="mt-4 flex gap-2 opacity-60 group-hover:opacity-100 transition">
                {[Twitter, Linkedin, Github].map((I, i) => (
                  <a key={i} href="#" className="grid h-8 w-8 place-items-center rounded-lg border border-border hover:bg-muted"><I className="h-3.5 w-3.5" /></a>
                ))}
              </div>
            </div>
          ))}
        </div>
      </Section>
    </>
  );
}
