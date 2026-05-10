import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHero, Section } from "@/components/site/sections";
import { services } from "@/lib/site-data";
import { ArrowUpRight } from "lucide-react";

export const Route = createFileRoute("/services")({
  head: () => ({ meta: [
    { title: "Services — G-Bytes" },
    { name: "description", content: "20 services across web, mobile, AI, SaaS, ERP, cloud and automation." },
    { property: "og:title", content: "G-Bytes Services" },
    { property: "og:description", content: "Full-stack capability across web, mobile, AI, cloud and more." },
  ]}),
  component: ServicesPage,
});

const featured = ["web-development", "app-development", "ai", "saas", "erp-crm", "ui-ux", "api"];

function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Capabilities"
        title={<>Twenty services. <span className="gradient-text">One partner.</span></>}
        sub="Everything you need to design, build, ship and grow a modern digital product — under one roof."
      />
      <Section className="pt-0">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 reveal">
          {services.map((s) => {
            const isFeatured = featured.includes(s.slug);
            const inner = (
              <div className="group relative h-full rounded-2xl border border-border bg-card/40 p-6 glow-hover overflow-hidden">
                <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full gradient-primary opacity-0 group-hover:opacity-20 blur-2xl transition" />
                <div className="grid h-11 w-11 place-items-center rounded-xl border border-border bg-muted/40">
                  <s.icon className="h-5 w-5 text-[var(--neon)]" />
                </div>
                <h3 className="mt-5 font-display text-lg font-semibold">{s.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{s.desc}</p>
                {isFeatured && (
                  <span className="mt-5 inline-flex items-center gap-1 text-xs font-medium text-[var(--neon)]">
                    Explore <ArrowUpRight className="h-3.5 w-3.5" />
                  </span>
                )}
              </div>
            );
            return isFeatured ? (
              <Link key={s.slug} to={`/services/${s.slug}` as string}>{inner}</Link>
            ) : <div key={s.slug}>{inner}</div>;
          })}
        </div>
      </Section>
    </>
  );
}
