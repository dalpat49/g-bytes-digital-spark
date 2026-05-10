import { useParams, Link } from "react-router-dom";
import { Section } from "@/components/site/sections";
import { blog } from "@/lib/site-data";
import { ArrowLeft } from "lucide-react";

export default function BlogPost() {
  const { slug } = useParams();
  const post = blog.find((p) => p.slug === slug) || blog[0];
  return (
    <Section>
      <Link to="/blog" className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground"><ArrowLeft className="h-4 w-4" /> All articles</Link>
      <article className="mx-auto mt-8 max-w-3xl">
        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          <span className="rounded-full bg-muted/50 px-2 py-0.5">{post.tag}</span>
          <span>{post.date}</span><span>· {post.read}</span>
        </div>
        <h1 className="mt-4 font-display text-4xl sm:text-5xl font-bold">{post.title}</h1>
        <p className="mt-6 text-lg text-muted-foreground">{post.excerpt}</p>
        <div className="prose prose-neutral mt-10 max-w-none text-base leading-relaxed">
          <p>This is a placeholder article body. Replace with your real content. The G-Bytes editorial workflow ships posts in MDX, but for the static demo we keep it simple.</p>
          <h2 className="mt-8 font-display text-2xl font-semibold">Why it matters</h2>
          <p className="mt-3 text-muted-foreground">Engineering decisions compound. Small, well-considered choices add up to fast, durable products.</p>
          <h2 className="mt-8 font-display text-2xl font-semibold">What's next</h2>
          <p className="mt-3 text-muted-foreground">Subscribe to the briefing on the home page for monthly notes.</p>
        </div>
      </article>
    </Section>
  );
}
