import { Link } from "@tanstack/react-router";
import { ArrowRight, Check } from "lucide-react";
import { PageHero, Section, SectionHeader } from "./sections";

export type ServiceContent = {
  eyebrow: string;
  title: React.ReactNode;
  sub: string;
  intro: string;
  features: { title: string; desc: string }[];
  process: { title: string; desc: string }[];
  stack: string[];
};

export function ServiceTemplate({ c }: { c: ServiceContent }) {
  return (
    <>
      <PageHero eyebrow={c.eyebrow} title={c.title} sub={c.sub}>
        <Link to="/contact" className="inline-flex h-12 items-center gap-2 rounded-xl gradient-primary px-6 text-sm font-medium text-primary-foreground btn-shine glow-hover">
          Get a quote <ArrowRight className="h-4 w-4" />
        </Link>
      </PageHero>

      <Section className="pt-0">
        <div className="reveal mx-auto max-w-3xl text-center text-lg text-muted-foreground">{c.intro}</div>
      </Section>

      <Section>
        <SectionHeader eyebrow="What you get" title={<>Built to <span className="gradient-text">deliver</span></>} />
        <div className="reveal mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {c.features.map((f) => (
            <div key={f.title} className="rounded-2xl border border-border bg-card/40 p-6 glow-hover">
              <Check className="h-5 w-5 text-[var(--neon)]" />
              <h3 className="mt-4 font-display text-lg font-semibold">{f.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{f.desc}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section>
        <SectionHeader eyebrow="How we work" title={<>Our <span className="gradient-text">process</span></>} />
        <div className="reveal mt-12 grid gap-4 md:grid-cols-4">
          {c.process.map((p, i) => (
            <div key={p.title} className="rounded-2xl border border-border bg-card/40 p-6">
              <div className="font-mono text-xs text-muted-foreground">{String(i + 1).padStart(2, "0")}</div>
              <h3 className="mt-3 font-display text-lg font-semibold">{p.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{p.desc}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section>
        <SectionHeader eyebrow="Stack" title={<>Tools we <span className="gradient-text">love</span></>} />
        <div className="reveal mt-10 flex flex-wrap justify-center gap-3">
          {c.stack.map((t) => (
            <span key={t} className="rounded-xl border border-border bg-card/40 px-5 py-3 font-mono text-sm">{t}</span>
          ))}
        </div>
      </Section>

      <Section>
        <div className="reveal rounded-3xl glass-strong p-10 text-center glow">
          <h3 className="font-display text-2xl sm:text-3xl font-bold">Have a project in mind?</h3>
          <p className="mt-3 text-muted-foreground">Tell us your goals — we'll come back with a clear plan.</p>
          <Link to="/contact" className="mt-6 inline-flex h-11 items-center gap-2 rounded-xl gradient-primary px-6 text-sm font-medium text-primary-foreground glow-hover">
            Start a conversation <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </Section>
    </>
  );
}
