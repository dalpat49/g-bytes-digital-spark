import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { Section } from "@/components/site/sections";
import { blog } from "@/lib/site-data";
import { ArrowLeft } from "lucide-react";

export const Route = createFileRoute("/blog/$slug")({
  loader: ({ params }) => {
    const post = blog.find((p) => p.slug === params.slug);
    if (!post) throw notFound();
    return { post };
  },
  head: ({ loaderData }) => ({ meta: [
    { title: `${loaderData?.post.title ?? "Article"} — G-Bytes` },
    { name: "description", content: loaderData?.post.excerpt ?? "" },
    { property: "og:title", content: loaderData?.post.title ?? "" },
    { property: "og:description", content: loaderData?.post.excerpt ?? "" },
  ]}),
  notFoundComponent: () => <div className="grid min-h-[60vh] place-items-center"><div className="text-center"><h1 className="text-3xl font-bold">Article not found</h1><Link to="/blog" className="mt-4 inline-block text-[var(--neon)]">Back to blog</Link></div></div>,
  errorComponent: ({ error }) => <div className="grid min-h-[60vh] place-items-center"><p>{error.message}</p></div>,
  component: () => {
    const { post } = Route.useLoaderData();
    return (
      <Section>
        <Link to="/blog" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground"><ArrowLeft className="h-4 w-4" /> All articles</Link>
        <article className="mx-auto mt-8 max-w-3xl">
          <div className="flex items-center gap-3 text-xs text-muted-foreground"><span className="rounded-full bg-muted px-2 py-1">{post.tag}</span><span>{post.date}</span><span>·</span><span>{post.read}</span></div>
          <h1 className="mt-4 text-balance text-4xl sm:text-5xl font-bold tracking-tight">{post.title}</h1>
          <p className="mt-4 text-lg text-muted-foreground">{post.excerpt}</p>
          <div className="mt-10 aspect-video rounded-2xl gradient-primary glow" />
          <div className="prose prose-invert mt-10 space-y-5 text-muted-foreground">
            <p>This is a placeholder article body. Replace with your real content — markdown, MDX or a CMS integration. Every blog route ships with its own SEO, OG tags and structured data.</p>
            <p>We focus on clear writing about engineering, AI, design systems and the operational side of running a software studio. No hot takes, no fluff — just the things we wish we'd known earlier.</p>
            <h2 className="font-display text-2xl font-bold text-foreground pt-4">A subheading</h2>
            <p>Body copy continues with detailed walkthroughs, code samples and links to related work. Each section is well-spaced and easy to scan on mobile.</p>
          </div>
        </article>
      </Section>
    );
  },
});
