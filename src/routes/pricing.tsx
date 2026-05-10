import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { PageHero, Section } from "@/components/site/sections";
import { pricing, faqs } from "@/lib/site-data";
import { Check, Sparkles, ArrowRight } from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

export const Route = createFileRoute("/pricing")({
  head: () => ({ meta: [
    { title: "Pricing — G-Bytes" },
    { name: "description", content: "Transparent pricing for web, app, SaaS and enterprise builds." },
    { property: "og:title", content: "G-Bytes Pricing" },
    { property: "og:description", content: "Fixed-price packages and custom engagements." },
  ]}),
  component: Pricing,
});

function Pricing() {
  const [yearly, setYearly] = useState(false);
  return (
    <>
      <PageHero
        eyebrow="Pricing"
        title={<>Simple, <span className="gradient-text">honest</span> pricing</>}
        sub="Pick a fixed-price package or talk to us about a custom engagement. No surprise invoices, ever."
      />
      <Section className="pt-0">
        <div className="reveal flex justify-center mb-10">
          <div className="inline-flex items-center gap-1 rounded-full border border-border bg-card/40 p-1">
            <button onClick={() => setYearly(false)} className={`px-4 py-1.5 text-sm rounded-full ${!yearly ? "gradient-primary text-primary-foreground" : "text-muted-foreground"}`}>Per project</button>
            <button onClick={() => setYearly(true)} className={`px-4 py-1.5 text-sm rounded-full ${yearly ? "gradient-primary text-primary-foreground" : "text-muted-foreground"}`}>Retainer (monthly)</button>
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {pricing.map((p) => {
            const display = p.price === null ? "Custom" : `$${(yearly ? Math.round(p.price * 0.6) : p.price).toLocaleString()}`;
            return (
              <div key={p.name} className={`relative rounded-3xl border p-8 glow-hover ${p.popular ? "border-transparent glass-strong glow" : "border-border bg-card/40"}`}>
                {p.popular && <span className="absolute -top-3 left-1/2 -translate-x-1/2 inline-flex items-center gap-1 rounded-full gradient-primary px-3 py-1 text-xs font-medium text-primary-foreground"><Sparkles className="h-3 w-3" /> Most popular</span>}
                <h3 className="font-display text-2xl font-bold">{p.name}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{p.desc}</p>
                <div className="mt-6 flex items-end gap-1">
                  <span className="font-display text-5xl font-bold">{display}</span>
                  {p.price !== null && <span className="text-sm text-muted-foreground mb-2">{yearly ? "/mo" : ""}</span>}
                </div>
                <ul className="mt-6 space-y-3">
                  {p.features.map((f) => (
                    <li key={f} className="flex items-start gap-2 text-sm"><Check className="h-4 w-4 mt-0.5 text-[var(--neon)] shrink-0" /> {f}</li>
                  ))}
                </ul>
                <Link to="/contact" className={`mt-8 inline-flex h-11 w-full items-center justify-center gap-2 rounded-xl text-sm font-medium ${p.popular ? "gradient-primary text-primary-foreground btn-shine" : "border border-border hover:bg-muted"}`}>
                  {p.price === null ? "Talk to sales" : "Get started"} <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            );
          })}
        </div>
      </Section>

      <Section>
        <div className="reveal mx-auto max-w-3xl">
          <h2 className="text-center text-3xl font-bold">Pricing FAQ</h2>
          <Accordion type="single" collapsible className="mt-8 space-y-3">
            {faqs.map((f, i) => (
              <AccordionItem key={i} value={`q-${i}`} className="rounded-xl border border-border bg-card/40 px-5">
                <AccordionTrigger className="text-left font-medium">{f.q}</AccordionTrigger>
                <AccordionContent className="text-muted-foreground">{f.a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </Section>
    </>
  );
}
