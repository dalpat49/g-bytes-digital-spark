import { PageHero, Section } from "@/components/site/sections";

export default function Privacy() {
  return (
    <>
      <PageHero eyebrow="Legal" title={<>Privacy <span className="gradient-text">policy</span></>} sub="How we collect, use and protect information at G-Bytes." />
      <Section>
        <div className="prose prose-neutral mx-auto max-w-3xl text-muted-foreground">
          <p>We collect only the information needed to deliver our services: contact details, project briefs and analytics on our own website. We do not sell or rent your data to third parties.</p>
          <h2 className="mt-8 font-display text-2xl font-semibold text-foreground">Data we collect</h2>
          <p>Name, email, company and any details you submit through forms or send via email.</p>
          <h2 className="mt-8 font-display text-2xl font-semibold text-foreground">How we use it</h2>
          <p>To respond to your enquiry, deliver project work and send occasional updates if you opt in.</p>
          <h2 className="mt-8 font-display text-2xl font-semibold text-foreground">Contact</h2>
          <p>Questions? Email <a className="text-[var(--neon)]" href="mailto:privacy@g-bytes.in">privacy@g-bytes.in</a>.</p>
        </div>
      </Section>
    </>
  );
}
