import { Link } from "react-router-dom";
import { PageHero, Section } from "@/components/site/sections";
import { blog } from "@/lib/site-data";
import { ArrowUpRight } from "lucide-react";

export default function Blog() {
  return (
    <>
      <PageHero eyebrow="Blog" title={<>Notes from the <span className="gradient-text">workshop</span></>} sub="Engineering, design and shipping product — written by the team." />
      <Section>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {blog.map((p) => (
            <Link key={p.slug} to={`/blog/${p.slug}`} className="group rounded-2xl border border-border bg-card/40 p-6 glow-hover">
              <div className="flex items-center gap-2 text-xs text-muted-foreground">
                <span className="rounded-full bg-muted/50 px-2 py-0.5">{p.tag}</span>
                <span>{p.date}</span>
                <span>· {p.read}</span>
              </div>
              <h3 className="mt-4 font-display text-xl font-semibold">{p.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{p.excerpt}</p>
              <span className="mt-5 inline-flex items-center gap-1 text-sm text-[var(--neon)]">Read article <ArrowUpRight className="h-4 w-4" /></span>
            </Link>
          ))}
        </div>
      </Section>
    </>
  );
}
