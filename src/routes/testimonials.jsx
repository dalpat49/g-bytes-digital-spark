import { PageHero, Section } from "@/components/site/sections";
import { testimonials } from "@/lib/site-data";
import { Star } from "lucide-react";

export default function Testimonials() {
  return (
    <>
      <PageHero eyebrow="Testimonials" title={<>Words from <span className="gradient-text">our clients</span></>} sub="A few notes from founders and product leaders we've shipped with." />
      <Section>
        <div className="grid gap-6 md:grid-cols-2">
          {testimonials.map((t) => (
            <figure key={t.name} className="rounded-3xl glass p-8 glow-hover">
              <div className="flex gap-0.5 text-[var(--neon)]">
                {Array.from({ length: 5 }).map((_, i) => <Star key={i} className="h-4 w-4 fill-current" />)}
              </div>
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
  );
}
