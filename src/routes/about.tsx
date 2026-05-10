import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHero, Section, SectionHeader } from "@/components/site/sections";
import { Counter } from "@/components/site/counter";
import { stats } from "@/lib/site-data";
import { Heart, Compass, Code2, Users, ArrowRight } from "lucide-react";

export const Route = createFileRoute("/about")({
  head: () => ({ meta: [
    { title: "About — G-Bytes" },
    { name: "description", content: "We're a senior software studio from Rajasthan, India, building world-class digital products." },
    { property: "og:title", content: "About G-Bytes" },
    { property: "og:description", content: "Senior engineers, calm process, premium outcomes." },
  ]}),
  component: About,
});

const values = [
  { icon: Heart, title: "Craft", desc: "We sweat the small stuff. Pixels, perf, prose — all of it." },
  { icon: Compass, title: "Honesty", desc: "Real timelines, real pricing, real status updates. Always." },
  { icon: Code2, title: "Senior-only", desc: "No juniors learning on your dime. Senior engineers, every project." },
  { icon: Users, title: "Partnership", desc: "We invest in your roadmap as if it were our own." },
];

function About() {
  return (
    <>
      <PageHero
        eyebrow="About G-Bytes"
        title={<>A <span className="gradient-text">senior</span> studio for ambitious teams</>}
        sub="We started G-Bytes to build software the way it should be built — calm, premium, and engineered to last. Today we partner with founders and enterprises across the world from our base in Rajasthan, India."
      />

      <Section className="pt-0">
        <div className="reveal grid gap-8 md:grid-cols-2 items-center">
          <div className="relative aspect-[4/3] rounded-3xl glass-strong overflow-hidden glow">
            <div className="absolute inset-0 gradient-radial opacity-60" />
            <div className="absolute inset-0 grid-bg grid-fade opacity-50" />
            <div className="absolute inset-0 grid place-items-center font-display text-7xl font-bold gradient-text">G-Bytes</div>
          </div>
          <div>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">Our story</h2>
            <p className="mt-4 text-muted-foreground">
              G-Bytes was founded by a small group of engineers tired of agency theater — the slideware,
              the missed deadlines, the bait-and-switch staffing. We built the studio we wanted to hire.
            </p>
            <p className="mt-4 text-muted-foreground">
              Five years and 120+ shipped products later, we still operate the same way: senior people,
              tight teams, transparent process and an obsession with craft.
            </p>
            <Link to="/contact" className="mt-8 inline-flex h-11 items-center gap-2 rounded-xl gradient-primary px-5 text-sm font-medium text-primary-foreground glow-hover">
              Work with us <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </Section>

      <Section>
        <SectionHeader eyebrow="What we believe" title={<>Values that <span className="gradient-text">guide</span> our work</>} />
        <div className="reveal mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {values.map((v) => (
            <div key={v.title} className="rounded-2xl border border-border bg-card/40 p-6 glow-hover">
              <div className="grid h-11 w-11 place-items-center rounded-xl gradient-primary text-primary-foreground">
                <v.icon className="h-5 w-5" />
              </div>
              <h3 className="mt-4 font-display text-lg font-semibold">{v.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{v.desc}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section className="py-12">
        <div className="reveal rounded-3xl glass-strong p-10 grid gap-8 sm:grid-cols-4 glow">
          {stats.map((s) => (
            <div key={s.label}>
              <div className="font-display text-4xl font-bold gradient-text"><Counter to={s.value} suffix={s.suffix} /></div>
              <div className="mt-1 text-sm text-muted-foreground">{s.label}</div>
            </div>
          ))}
        </div>
      </Section>
    </>
  );
}
