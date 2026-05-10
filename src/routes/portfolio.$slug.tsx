import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { PageHero, Section, SectionHeader } from "@/components/site/sections";
import { projects } from "@/lib/site-data";
import { ArrowLeft, Check } from "lucide-react";

export const Route = createFileRoute("/portfolio/$slug")({
  loader: ({ params }) => {
    const project = projects.find((p) => p.slug === params.slug);
    if (!project) throw notFound();
    return { project };
  },
  head: ({ loaderData }) => ({ meta: [
    { title: `${loaderData?.project.title ?? "Case study"} — G-Bytes` },
    { name: "description", content: loaderData?.project.desc ?? "" },
    { property: "og:title", content: loaderData?.project.title ?? "" },
    { property: "og:description", content: loaderData?.project.desc ?? "" },
  ]}),
  notFoundComponent: () => (
    <div className="grid min-h-[60vh] place-items-center"><div className="text-center"><h1 className="text-3xl font-bold">Project not found</h1><Link to="/portfolio" className="mt-4 inline-block text-[var(--neon)]">Back to portfolio</Link></div></div>
  ),
  errorComponent: ({ error }) => <div className="grid min-h-[60vh] place-items-center"><p>{error.message}</p></div>,
  component: ProjectPage,
});

function ProjectPage() {
  const { project: p } = Route.useLoaderData();
  return (
    <>
      <Section className="pt-0">
        <Link to="/portfolio" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground"><ArrowLeft className="h-4 w-4" /> All projects</Link>
      </Section>
      <PageHero eyebrow={p.category} title={p.title} sub={p.desc} />
      <Section className="pt-0">
        <div className={`reveal relative aspect-[16/9] overflow-hidden rounded-3xl border border-border bg-gradient-to-br ${p.color}`}>
          <div className="absolute inset-0 grid-bg grid-fade opacity-40" />
          <div className="absolute inset-0 grid place-items-center font-display text-6xl sm:text-8xl font-bold text-foreground/40">{p.title}</div>
        </div>
      </Section>
      <Section>
        <div className="grid gap-12 md:grid-cols-3">
          <div className="md:col-span-2 space-y-6">
            <h2 className="text-3xl font-bold">The challenge</h2>
            <p className="text-muted-foreground">The team needed a system that could scale with rapid growth without compromising on user experience or operational efficiency. Existing tools were slowing the team down and creating data silos.</p>
            <h2 className="text-3xl font-bold pt-6">Our approach</h2>
            <p className="text-muted-foreground">Over a focused 8-week engagement we redesigned the core flows, rebuilt the platform on a modern edge-deployed stack and migrated the data with zero downtime.</p>
            <h2 className="text-3xl font-bold pt-6">Outcome</h2>
            <ul className="space-y-3">
              {["38% increase in conversion", "60% faster admin workflows", "Sub-1s LCP across all pages", "Reduced infra cost by 42%"].map((o) => (
                <li key={o} className="flex items-center gap-2"><Check className="h-4 w-4 text-[var(--neon)]" /> {o}</li>
              ))}
            </ul>
          </div>
          <aside className="rounded-2xl border border-border bg-card/40 p-6 h-fit">
            <h3 className="font-display text-lg font-semibold">Project</h3>
            <dl className="mt-4 space-y-3 text-sm">
              <div><dt className="text-muted-foreground">Category</dt><dd>{p.category}</dd></div>
              <div><dt className="text-muted-foreground">Tag</dt><dd>{p.tag}</dd></div>
              <div><dt className="text-muted-foreground">Timeline</dt><dd>8 weeks</dd></div>
              <div><dt className="text-muted-foreground">Team</dt><dd>4 engineers, 1 designer</dd></div>
            </dl>
          </aside>
        </div>
      </Section>
    </>
  );
}
