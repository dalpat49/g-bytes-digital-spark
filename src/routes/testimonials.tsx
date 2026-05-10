import { createFileRoute } from "@tanstack/react-router";
import { PageHero, Section } from "@/components/site/sections";
import { testimonials } from "@/lib/site-data";
import { Star } from "lucide-react";

export const Route = createFileRoute("/testimonials")({
  head: () => ({ meta: [
    { title: "Testimonials — G-Bytes" },
    { name: "description", content: "What founders and operators say about working with G-Bytes." },
    { property: "og:title", content: "G-Bytes Testimonials" },
    { property: "og:description", content: "Words from people we've shipped with." },
  ]}),
  component: () => (
    <>
      <PageHero eyebrow="Kind words" title={<>What our <span className="gradient-text">clients</span> say</>} sub="A few words from teams we've partnered with." />
      <Section className="pt-0">
        <div className="reveal grid gap-6 md:grid-cols-2">
          {[...testimonials, ...testimonials].map((t, i) => (
            <figure key={i} className="rounded-3xl glass p-8 glow-hover">
              <div className="flex gap-0.5 text-[var(--neon)]">{Array.from({length:5}).map((_,j)=><Star key={j} className="h-4 w-4 fill-current" />)}</div>
              <blockquote className="mt-4 text-lg">"{t.quote}"</blockquote>
              <figcaption className="mt-6 flex items-center gap-3">
                <div className="grid h-10 w-10 place-items-center rounded-full gradient-primary text-primary-foreground font-semibold">{t.name[0]}</div>
                <div><div className="font-medium">{t.name}</div><div className="text-xs text-muted-foreground">{t.role}</div></div>
              </figcaption>
            </figure>
          ))}
        </div>
      </Section>
    </>
  ),
});
