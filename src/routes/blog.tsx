import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHero, Section } from "@/components/site/sections";
import { blog } from "@/lib/site-data";
import { ArrowUpRight } from "lucide-react";

export const Route = createFileRoute("/blog")({
  head: () => ({ meta: [
    { title: "Blog — G-Bytes" },
    { name: "description", content: "Notes on engineering, AI and shipping product." },
    { property: "og:title", content: "G-Bytes Blog" },
    { property: "og:description", content: "Engineering and product notes from the studio." },
  ]}),
  component: () => (
    <>
      <PageHero eyebrow="Blog" title={<>Notes from <span className="gradient-text">the studio</span></>} sub="Engineering, AI, design and product writing from the G-Bytes team." />
      <Section className="pt-0">
        <div className="reveal grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {blog.map((p) => (
            <Link key={p.slug} to="/blog/$slug" params={{ slug: p.slug }} className="group rounded-2xl border border-border bg-card/40 p-6 glow-hover overflow-hidden">
              <div className="aspect-video rounded-xl gradient-primary opacity-80 grid place-items-center font-display text-2xl font-bold text-primary-foreground">{p.tag}</div>
              <div className="mt-4 flex items-center gap-3 text-xs text-muted-foreground"><span>{p.date}</span><span>·</span><span>{p.read}</span></div>
              <h3 className="mt-2 font-display text-xl font-semibold group-hover:gradient-text">{p.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{p.excerpt}</p>
              <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-[var(--neon)]">Read more <ArrowUpRight className="h-4 w-4" /></span>
            </Link>
          ))}
        </div>
      </Section>
    </>
  ),
});
