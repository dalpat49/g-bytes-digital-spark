import { PageHero, Section } from "@/components/site/sections";
import { Mail, MessageSquare, LifeBuoy } from "lucide-react";

export default function Support() {
  const channels = [
    { icon: Mail, title: "Email", desc: "Replies within one business day.", value: "support@g-bytes.in" },
    { icon: MessageSquare, title: "Chat", desc: "Live chat during business hours.", value: "Mon–Fri, 9am–6pm IST" },
    { icon: LifeBuoy, title: "Premium", desc: "Priority response for retainer clients.", value: "24/7 SLA" },
  ];
  return (
    <>
      <PageHero eyebrow="Support" title={<>We're <span className="gradient-text">here to help</span></>} sub="Pick the channel that suits you. We're a small, attentive team — you'll talk to a real person." />
      <Section>
        <div className="grid gap-6 md:grid-cols-3">
          {channels.map((c) => (
            <div key={c.title} className="rounded-2xl border border-border bg-card/40 p-6 glow-hover">
              <c.icon className="h-5 w-5 text-[var(--neon)]" />
              <h3 className="mt-4 font-display text-lg font-semibold">{c.title}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{c.desc}</p>
              <p className="mt-3 font-mono text-sm">{c.value}</p>
            </div>
          ))}
        </div>
      </Section>
    </>
  );
}
