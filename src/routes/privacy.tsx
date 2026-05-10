import { createFileRoute } from "@tanstack/react-router";
import { Section, PageHero } from "@/components/site/sections";

export const Route = createFileRoute("/privacy")({
  head: () => ({ meta: [
    { title: "Privacy Policy — G-Bytes" },
    { name: "description", content: "How G-Bytes collects, uses and protects your information." },
    { property: "og:title", content: "Privacy Policy" },
    { property: "og:description", content: "How G-Bytes collects, uses and protects your information." },
  ]}),
  component: () => (
    <>
      <PageHero eyebrow="Legal" title="Privacy Policy" sub="Last updated: May 2026" />
      <Section className="pt-0">
        <article className="mx-auto max-w-3xl space-y-6 text-muted-foreground">
          <p>How G-Bytes collects, uses and protects your information. This document is provided as a starting template — replace with the legal copy reviewed by your counsel.</p>
          <h2 className="font-display text-2xl font-bold text-foreground pt-4">1. Overview</h2>
          <p>By accessing or using g-bytes.in or any of our services you agree to the terms set out in this document.</p>
          <h2 className="font-display text-2xl font-bold text-foreground pt-4">2. Your rights</h2>
          <p>You retain full ownership of any IP, content and data you provide to us. We will only use it for the purposes you authorise.</p>
          <h2 className="font-display text-2xl font-bold text-foreground pt-4">3. Our responsibilities</h2>
          <p>We commit to delivering work to the standards described in our master services agreement and to handling your data responsibly.</p>
          <h2 className="font-display text-2xl font-bold text-foreground pt-4">4. Contact</h2>
          <p>Questions about this document? Email info@g-bytes.in.</p>
        </article>
      </Section>
    </>
  ),
});
