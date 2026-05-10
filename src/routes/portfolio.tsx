import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { PageHero, Section } from "@/components/site/sections";
import { projects } from "@/lib/site-data";
import { ArrowUpRight } from "lucide-react";

export const Route = createFileRoute("/portfolio")({
  head: () => ({ meta: [
    { title: "Portfolio — G-Bytes" },
    { name: "description", content: "Featured work across SaaS, ERP, AI, e-commerce and mobile." },
    { property: "og:title", content: "G-Bytes Portfolio" },
    { property: "og:description", content: "A selection of recent product launches." },
  ]}),
  component: Portfolio,
});

const cats = ["All", "SaaS", "ERP", "CRM", "AI", "E-Commerce", "Mobile"] as const;

function Portfolio() {
  const [cat, setCat] = useState<(typeof cats)[number]>("All");
  const filtered = cat === "All" ? projects : projects.filter((p) => p.category === cat);
  return (
    <>
      <PageHero
        eyebrow="Portfolio"
        title={<>Work that <span className="gradient-text">ships</span></>}
        sub="A small selection of recent products. The full back catalog is available on request."
      />
      <Section className="pt-0">
        <div className="reveal flex flex-wrap justify-center gap-2 mb-10">
          {cats.map((c) => (
            <button
              key={c}
              onClick={() => setCat(c)}
              className={`rounded-full border px-4 py-2 text-sm transition ${cat === c ? "gradient-primary text-primary-foreground border-transparent glow" : "border-border text-muted-foreground hover:bg-muted"}`}
            >
              {c}
            </button>
          ))}
        </div>
        <div className="grid gap-6 md:grid-cols-2">
          {filtered.map((p) => (
            <Link
              key={p.slug}
              to="/portfolio/$slug"
              params={{ slug: p.slug }}
              className="group relative overflow-hidden rounded-3xl border border-border p-8 sm:p-10 min-h-[300px] glow-hover"
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${p.color} opacity-30 group-hover:opacity-40 transition`} />
              <div className="absolute inset-0 grid-bg grid-fade opacity-30" />
              <div className="relative flex h-full flex-col justify-between">
                <div className="flex items-center gap-2">
                  <span className="rounded-full bg-background/40 backdrop-blur px-3 py-1 text-xs">{p.category}</span>
                  <span className="rounded-full border border-border bg-background/40 backdrop-blur px-3 py-1 text-xs">{p.tag}</span>
                </div>
                <div>
                  <h3 className="font-display text-3xl font-bold">{p.title}</h3>
                  <p className="mt-2 max-w-md text-sm text-foreground/80">{p.desc}</p>
                  <div className="mt-5 inline-flex items-center gap-1 text-sm font-medium">
                    Case study <ArrowUpRight className="h-4 w-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition" />
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </Section>
    </>
  );
}
