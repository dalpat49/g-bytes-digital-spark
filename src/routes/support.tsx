import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHero, Section } from "@/components/site/sections";
import { LifeBuoy, Mail, MessageCircle, BookOpen } from "lucide-react";

export const Route = createFileRoute("/support")({
  head: () => ({ meta: [
    { title: "Support — G-Bytes" },
    { name: "description", content: "Get help from the G-Bytes support team." },
    { property: "og:title", content: "G-Bytes Support" },
    { property: "og:description", content: "Real humans, fast replies." },
  ]}),
  component: () => (
    <>
      <PageHero eyebrow="Support" title={<>We're <span className="gradient-text">here to help</span></>} sub="Existing client? Pick the channel that fits — we usually reply within a few hours." />
      <Section className="pt-0">
        <div className="reveal grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { icon: Mail, title: "Email", desc: "info@g-bytes.in", href: "mailto:info@g-bytes.in" },
            { icon: MessageCircle, title: "Live chat", desc: "Mon–Fri, 9am–7pm IST" },
            { icon: BookOpen, title: "Docs", desc: "Read the project docs" },
            { icon: LifeBuoy, title: "Emergency", desc: "Priority SLA support" },
          ].map((c, i) => (
            <a key={i} href={c.href ?? "#"} className="rounded-2xl border border-border bg-card/40 p-6 glow-hover">
              <div className="grid h-11 w-11 place-items-center rounded-xl gradient-primary text-primary-foreground"><c.icon className="h-5 w-5" /></div>
              <h3 className="mt-4 font-display text-lg font-semibold">{c.title}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{c.desc}</p>
            </a>
          ))}
        </div>
        <div className="mt-12 text-center">
          <Link to="/contact" className="inline-flex h-11 items-center rounded-xl gradient-primary px-6 text-sm font-medium text-primary-foreground glow-hover">Open a ticket</Link>
        </div>
      </Section>
    </>
  ),
});
