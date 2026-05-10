import { createFileRoute } from "@tanstack/react-router";
import { PageHero, Section } from "@/components/site/sections";

export const Route = createFileRoute("/technologies")({
  head: () => ({ meta: [
    { title: "Technologies — G-Bytes" },
    { name: "description", content: "The frameworks, languages and platforms we use to build modern products." },
    { property: "og:title", content: "Technologies we use" },
    { property: "og:description", content: "Battle-tested stack for web, mobile, AI and cloud." },
  ]}),
  component: Tech,
});

const groups = [
  { title: "Frontend", items: ["React", "Next.js", "Vue", "TanStack", "Tailwind CSS", "GSAP", "Framer Motion", "TypeScript"] },
  { title: "Backend", items: ["Node.js", "Laravel", "Python", "FastAPI", "NestJS", "Hono", "GraphQL", "REST"] },
  { title: "Mobile & Desktop", items: ["Flutter", "React Native", "Swift", "Kotlin", "Electron.js", "Tauri"] },
  { title: "Data", items: ["PostgreSQL", "MySQL", "MongoDB", "Redis", "ClickHouse", "Pinecone", "pgvector"] },
  { title: "Cloud & DevOps", items: ["AWS", "GCP", "Cloudflare", "Vercel", "Docker", "Kubernetes", "Terraform"] },
  { title: "AI", items: ["OpenAI", "Anthropic", "Llama", "LangChain", "Vector Search", "Whisper"] },
];

function Tech() {
  return (
    <>
      <PageHero
        eyebrow="Technologies"
        title={<>The <span className="gradient-text">stack</span> we ship with</>}
        sub="We're language-agnostic — we pick the right tool for each problem and stay current with what's actually working in production."
      />
      <Section className="pt-0">
        <div className="reveal grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {groups.map((g) => (
            <div key={g.title} className="rounded-2xl border border-border bg-card/40 p-6 glow-hover">
              <h3 className="font-display text-lg font-semibold">{g.title}</h3>
              <div className="mt-4 flex flex-wrap gap-2">
                {g.items.map((i) => (
                  <span key={i} className="rounded-lg border border-border bg-muted/40 px-3 py-1.5 font-mono text-xs">{i}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </Section>
    </>
  );
}
