import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, Check, Sparkles, Zap, Shield, Rocket, Star } from "lucide-react";
import { Section, SectionHeader, Eyebrow } from "@/components/site/sections";
import { services, techStack, stats, projects, testimonials, faqs } from "@/lib/site-data";
import { Counter } from "@/components/site/counter";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "G-Bytes — Building Powerful Digital Solutions" },
      { name: "description", content: "Premium IT studio building web, mobile, AI, SaaS, ERP, cloud and automation products. Based in Rajasthan, shipping worldwide." },
      { property: "og:title", content: "G-Bytes — Building Powerful Digital Solutions" },
      { property: "og:description", content: "Web, mobile, AI, SaaS and cloud products engineered for ambitious teams." },
    ],
  }),
  component: Home,
});

function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0 grid-bg grid-fade opacity-70" />
      <div className="absolute inset-0 gradient-radial opacity-40" />
      <div className="absolute -top-40 -left-40 h-96 w-96 rounded-full bg-[var(--neon)] opacity-20 blur-3xl animate-blob" />
      <div className="absolute top-20 -right-32 h-[28rem] w-[28rem] rounded-full bg-[var(--neon-2)] opacity-20 blur-3xl animate-blob" style={{ animationDelay: "-6s" }} />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 pt-20 pb-32">
        <div className="mx-auto max-w-4xl text-center">
          <div className="reveal flex justify-center">
            <Eyebrow>Now booking · Q3 2026 engagements</Eyebrow>
          </div>
          <h1 className="reveal mt-6 text-balance text-5xl sm:text-7xl lg:text-8xl font-bold tracking-tight leading-[1.02]">
            Building <span className="gradient-text">Powerful</span><br />Digital Solutions
          </h1>
          <p className="reveal mx-auto mt-6 max-w-2xl text-base sm:text-lg text-muted-foreground">
            G-Bytes is a senior software studio shipping web, mobile, AI and SaaS products
            for founders and enterprises. Premium engineering, on-time, every time.
          </p>
          <div className="reveal mt-10 flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link to="/contact" className="group inline-flex h-12 items-center gap-2 rounded-xl gradient-primary px-6 text-sm font-medium text-primary-foreground btn-shine glow-hover">
              Start a project <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
            </Link>
            <Link to="/portfolio" className="inline-flex h-12 items-center gap-2 rounded-xl border border-border glass px-6 text-sm font-medium hover:bg-muted">
              View our work <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="reveal mt-12 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-xs text-muted-foreground">
            {["ISO-grade security", "Senior engineers only", "Fixed-price options", "100% IP ownership"].map((t) => (
              <span key={t} className="inline-flex items-center gap-1.5"><Check className="h-3.5 w-3.5 text-[var(--neon)]" /> {t}</span>
            ))}
          </div>
        </div>

        {/* Floating preview card */}
        <div className="reveal relative mx-auto mt-20 max-w-5xl">
          <div className="relative rounded-3xl glass-strong p-2 glow">
            <div className="rounded-2xl bg-background/60 p-6 sm:p-10">
              <div className="grid gap-6 sm:grid-cols-3">
                {[
                  { icon: Zap, title: "Ship fast", desc: "First release in weeks, not quarters." },
                  { icon: Shield, title: "Built to last", desc: "Tested, observable, documented systems." },
                  { icon: Rocket, title: "Scale-ready", desc: "Cloud-native architecture from day one." },
                ].map((c) => (
                  <div key={c.title} className="rounded-xl border border-border bg-card/50 p-5 glow-hover">
                    <c.icon className="h-5 w-5 text-[var(--neon)]" />
                    <h3 className="mt-3 font-display font-semibold">{c.title}</h3>
                    <p className="mt-1 text-sm text-muted-foreground">{c.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ServicesGrid() {
  return (
    <Section>
      <SectionHeader
        eyebrow="What we do"
        title={<>Full-stack capability, <span className="gradient-text">end to end</span></>}
        sub="From first sketch to production rollout — design, engineering, AI, cloud and ongoing care under one roof."
      />
      <div className="reveal mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {services.slice(0, 9).map((s) => (
          <Link
            key={s.slug}
            to="/services"
            className="group relative rounded-2xl border border-border bg-card/40 p-6 backdrop-blur-sm transition glow-hover overflow-hidden"
          >
            <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full gradient-primary opacity-0 group-hover:opacity-20 blur-2xl transition" />
            <div className="relative grid h-11 w-11 place-items-center rounded-xl border border-border bg-muted/40">
              <s.icon className="h-5 w-5 text-[var(--neon)]" />
            </div>
            <h3 className="mt-5 font-display text-lg font-semibold">{s.title}</h3>
            <p className="mt-2 text-sm text-muted-foreground">{s.desc}</p>
            <span className="mt-5 inline-flex items-center gap-1 text-xs font-medium text-[var(--neon)] opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition">
              Learn more <ArrowUpRight className="h-3.5 w-3.5" />
            </span>
          </Link>
        ))}
      </div>
      <div className="mt-10 text-center">
        <Link to="/services" className="inline-flex h-11 items-center gap-2 rounded-xl border border-border glass px-5 text-sm font-medium hover:bg-muted">
          All 20 services <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </Section>
  );
}

function StatsBand() {
  return (
    <Section className="py-16">
      <div className="reveal rounded-3xl glass-strong p-8 sm:p-12 glow">
        <div className="grid gap-8 sm:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label}>
              <div className="font-display text-4xl sm:text-5xl font-bold gradient-text">
                <Counter to={s.value} suffix={s.suffix} />
              </div>
              <div className="mt-2 text-sm text-muted-foreground">{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}

function Process() {
  const steps = [
    { n: "01", title: "Discover", desc: "We dig into your goals, users and constraints. No fluff, no slideware." },
    { n: "02", title: "Design", desc: "Wireframes, prototypes and a design system you can grow with." },
    { n: "03", title: "Build", desc: "Senior engineers, modern stack, weekly demos and tight feedback loops." },
    { n: "04", title: "Launch", desc: "Cloud deploy, observability and a calm post-launch maintenance plan." },
  ];
  return (
    <Section>
      <SectionHeader eyebrow="How we work" title={<>A calm, <span className="gradient-text">predictable</span> process</>} sub="Four phases, transparent pricing, weekly demos. You always know what's next." />
      <div className="reveal mt-14 grid gap-4 md:grid-cols-4">
        {steps.map((s, i) => (
          <div key={s.n} className="relative rounded-2xl border border-border bg-card/40 p-6 glow-hover">
            <div className="font-mono text-xs text-muted-foreground">{s.n}</div>
            <h3 className="mt-3 font-display text-xl font-semibold">{s.title}</h3>
            <p className="mt-2 text-sm text-muted-foreground">{s.desc}</p>
            {i < steps.length - 1 && (
              <div className="hidden md:block absolute top-1/2 -right-2 h-px w-4 bg-gradient-to-r from-[var(--neon)] to-transparent" />
            )}
          </div>
        ))}
      </div>
    </Section>
  );
}

function FeaturedWork() {
  return (
    <Section>
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 reveal">
        <div>
          <Eyebrow>Featured work</Eyebrow>
          <h2 className="mt-4 text-3xl sm:text-5xl font-bold tracking-tight">Recent <span className="gradient-text">launches</span></h2>
        </div>
        <Link to="/portfolio" className="inline-flex items-center gap-1 text-sm font-medium hover:text-[var(--neon)]">All projects <ArrowRight className="h-4 w-4" /></Link>
      </div>
      <div className="reveal mt-12 grid gap-6 md:grid-cols-2">
        {projects.slice(0, 4).map((p, i) => (
          <Link
            key={p.slug}
            to="/portfolio/$slug"
            params={{ slug: p.slug }}
            className={`group relative overflow-hidden rounded-3xl border border-border p-8 sm:p-10 min-h-[320px] glow-hover ${i % 2 === 0 ? "md:translate-y-4" : ""}`}
          >
            <div className={`absolute inset-0 bg-gradient-to-br ${p.color} opacity-30 group-hover:opacity-40 transition`} />
            <div className="absolute inset-0 grid-bg grid-fade opacity-30" />
            <div className="relative flex h-full flex-col justify-between">
              <div className="flex items-center gap-2">
                <span className="rounded-full bg-background/40 backdrop-blur px-3 py-1 text-xs font-medium">{p.category}</span>
                <span className="rounded-full border border-border bg-background/40 backdrop-blur px-3 py-1 text-xs">{p.tag}</span>
              </div>
              <div>
                <h3 className="font-display text-3xl sm:text-4xl font-bold">{p.title}</h3>
                <p className="mt-2 max-w-md text-sm text-foreground/80">{p.desc}</p>
                <div className="mt-6 inline-flex items-center gap-1 text-sm font-medium">
                  Read case study <ArrowUpRight className="h-4 w-4 transition group-hover:translate-x-1 group-hover:-translate-y-1" />
                </div>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </Section>
  );
}

function TechMarquee() {
  const items = [...techStack, ...techStack];
  return (
    <Section className="py-16 overflow-hidden">
      <SectionHeader eyebrow="Our toolbox" title={<>The <span className="gradient-text">stack</span> we trust</>} />
      <div className="relative mt-12 mask-fade">
        <div className="marquee gap-3">
          {items.map((t, i) => (
            <div key={i} className="shrink-0 rounded-xl border border-border bg-card/40 px-6 py-4 font-mono text-sm">
              {t}
            </div>
          ))}
        </div>
      </div>
      <style>{`.mask-fade { mask-image: linear-gradient(to right, transparent, black 10%, black 90%, transparent); }`}</style>
    </Section>
  );
}

function Testimonials() {
  return (
    <Section>
      <SectionHeader eyebrow="Loved by founders" title={<>Words from people we've <span className="gradient-text">shipped with</span></>} />
      <div className="reveal mt-14 grid gap-6 md:grid-cols-2">
        {testimonials.map((t) => (
          <figure key={t.name} className="rounded-3xl glass p-8 glow-hover">
            <div className="flex gap-0.5 text-[var(--neon)]">
              {Array.from({ length: 5 }).map((_, i) => <Star key={i} className="h-4 w-4 fill-current" />)}
            </div>
            <blockquote className="mt-4 text-lg text-balance">"{t.quote}"</blockquote>
            <figcaption className="mt-6 flex items-center gap-3">
              <div className="grid h-10 w-10 place-items-center rounded-full gradient-primary text-primary-foreground font-semibold">
                {t.name[0]}
              </div>
              <div>
                <div className="font-medium">{t.name}</div>
                <div className="text-xs text-muted-foreground">{t.role}</div>
              </div>
            </figcaption>
          </figure>
        ))}
      </div>
    </Section>
  );
}

function FAQSection() {
  return (
    <Section>
      <SectionHeader eyebrow="FAQ" title={<>Questions, <span className="gradient-text">answered</span></>} />
      <div className="reveal mx-auto mt-12 max-w-3xl">
        <Accordion type="single" collapsible className="space-y-3">
          {faqs.map((f, i) => (
            <AccordionItem key={i} value={`item-${i}`} className="rounded-xl border border-border bg-card/40 px-5">
              <AccordionTrigger className="text-left text-base font-medium">{f.q}</AccordionTrigger>
              <AccordionContent className="text-muted-foreground">{f.a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </Section>
  );
}

function CTA() {
  return (
    <Section>
      <div className="reveal relative overflow-hidden rounded-3xl glass-strong p-10 sm:p-16 text-center glow">
        <div className="absolute inset-0 gradient-radial opacity-50" />
        <div className="absolute -bottom-32 left-1/2 -translate-x-1/2 h-64 w-[40rem] rounded-full gradient-primary opacity-30 blur-3xl" />
        <div className="relative">
          <Sparkles className="mx-auto h-7 w-7 text-[var(--neon)]" />
          <h2 className="mt-4 text-balance text-3xl sm:text-5xl font-bold tracking-tight">
            Ready to build something <span className="gradient-text">unforgettable?</span>
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-muted-foreground">
            Tell us about your project. We respond within one business day with a clear plan and a fair price.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link to="/contact" className="inline-flex h-12 items-center gap-2 rounded-xl gradient-primary px-6 text-sm font-medium text-primary-foreground btn-shine glow-hover">
              Book a discovery call <ArrowRight className="h-4 w-4" />
            </Link>
            <a href="mailto:info@g-bytes.in" className="inline-flex h-12 items-center gap-2 rounded-xl border border-border glass px-6 text-sm font-medium hover:bg-muted">
              info@g-bytes.in
            </a>
          </div>
        </div>
      </div>
    </Section>
  );
}

function Newsletter() {
  return (
    <Section className="py-12">
      <div className="reveal flex flex-col gap-6 rounded-2xl border border-border bg-card/40 p-8 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h3 className="font-display text-xl font-semibold">The G-Bytes briefing</h3>
          <p className="mt-1 text-sm text-muted-foreground">Monthly notes on engineering, AI and shipping product. No spam.</p>
        </div>
        <form className="flex w-full max-w-md gap-2" onSubmit={(e) => e.preventDefault()}>
          <input type="email" required placeholder="you@company.com" className="h-11 flex-1 rounded-lg border border-border bg-background/60 px-4 text-sm outline-none focus:ring-2 focus:ring-[var(--neon)]" />
          <button className="h-11 rounded-lg gradient-primary px-5 text-sm font-medium text-primary-foreground btn-shine">Subscribe</button>
        </form>
      </div>
    </Section>
  );
}

function Home() {
  return (
    <>
      <Hero />
      <ServicesGrid />
      <StatsBand />
      <Process />
      <FeaturedWork />
      <TechMarquee />
      <Testimonials />
      <FAQSection />
      <CTA />
      <Newsletter />
    </>
  );
}
