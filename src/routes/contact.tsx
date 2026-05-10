import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { PageHero, Section } from "@/components/site/sections";
import { Mail, MapPin, Phone, Send, Check } from "lucide-react";

export const Route = createFileRoute("/contact")({
  head: () => ({ meta: [
    { title: "Contact — G-Bytes" },
    { name: "description", content: "Get in touch with G-Bytes — we reply within one business day." },
    { property: "og:title", content: "Contact G-Bytes" },
    { property: "og:description", content: "Tell us about your project. Real humans reply." },
  ]}),
  component: Contact,
});

function Contact() {
  const [sent, setSent] = useState(false);
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title={<>Let's build something <span className="gradient-text">great</span></>}
        sub="Tell us about your project. We respond within one business day with a clear next step."
      />
      <Section className="pt-0">
        <div className="grid gap-10 md:grid-cols-5">
          <div className="md:col-span-2 space-y-4">
            {[
              { icon: Mail, label: "Email", value: "info@g-bytes.in", href: "mailto:info@g-bytes.in" },
              { icon: Phone, label: "Phone", value: "+91 00000 00000", href: "tel:+910000000000" },
              { icon: MapPin, label: "Office", value: "Rajasthan, India" },
            ].map((c) => {
              const Inner = (
                <div className="flex items-start gap-4 rounded-2xl border border-border bg-card/40 p-5 glow-hover">
                  <div className="grid h-10 w-10 place-items-center rounded-xl gradient-primary text-primary-foreground"><c.icon className="h-5 w-5" /></div>
                  <div>
                    <div className="text-xs uppercase tracking-wider text-muted-foreground">{c.label}</div>
                    <div className="mt-0.5 font-medium">{c.value}</div>
                  </div>
                </div>
              );
              return c.href ? <a key={c.label} href={c.href}>{Inner}</a> : <div key={c.label}>{Inner}</div>;
            })}
          </div>

          <form
            onSubmit={(e) => { e.preventDefault(); setSent(true); }}
            className="md:col-span-3 rounded-3xl glass-strong p-8 glow space-y-5"
          >
            {sent ? (
              <div className="flex flex-col items-center text-center py-12">
                <div className="grid h-14 w-14 place-items-center rounded-full gradient-primary text-primary-foreground"><Check className="h-7 w-7" /></div>
                <h3 className="mt-4 font-display text-2xl font-bold">Message sent</h3>
                <p className="mt-2 text-muted-foreground">Thanks — we'll get back to you within one business day.</p>
              </div>
            ) : (
              <>
                <div className="grid gap-5 sm:grid-cols-2">
                  <Field label="Name" type="text" required placeholder="Jane Doe" />
                  <Field label="Email" type="email" required placeholder="jane@company.com" />
                </div>
                <Field label="Company" type="text" placeholder="Acme Inc." />
                <div>
                  <label className="text-sm font-medium">Project type</label>
                  <select className="mt-2 h-11 w-full rounded-lg border border-border bg-background/60 px-3 text-sm">
                    {["Web app", "Mobile app", "AI / LLM", "SaaS", "ERP / CRM", "Redesign", "Other"].map((o) => <option key={o}>{o}</option>)}
                  </select>
                </div>
                <div>
                  <label className="text-sm font-medium">Project details</label>
                  <textarea required rows={5} placeholder="Tell us about your goals, timeline and budget..." className="mt-2 w-full rounded-lg border border-border bg-background/60 p-3 text-sm" />
                </div>
                <button className="inline-flex h-12 items-center gap-2 rounded-xl gradient-primary px-6 text-sm font-medium text-primary-foreground btn-shine glow-hover">
                  Send message <Send className="h-4 w-4" />
                </button>
              </>
            )}
          </form>
        </div>
      </Section>
    </>
  );
}

function Field(props: React.InputHTMLAttributes<HTMLInputElement> & { label: string }) {
  const { label, ...rest } = props;
  return (
    <div>
      <label className="text-sm font-medium">{label}</label>
      <input {...rest} className="mt-2 h-11 w-full rounded-lg border border-border bg-background/60 px-3 text-sm outline-none focus:ring-2 focus:ring-[var(--neon)]" />
    </div>
  );
}
