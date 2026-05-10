import { PageHero, Section } from "@/components/site/sections";

export default function Terms() {
  return (
    <>
      <PageHero eyebrow="Legal" title={<>Terms of <span className="gradient-text">service</span></>} sub="The agreement under which we provide our services." />
      <Section>
        <div className="prose prose-neutral mx-auto max-w-3xl text-muted-foreground">
          <p>By engaging G-Bytes you agree to these terms. Project-specific scope, deliverables, payment milestones and IP ownership are detailed in your individual statement of work.</p>
          <h2 className="mt-8 font-display text-2xl font-semibold text-foreground">Ownership</h2>
          <p>You own 100% of the source code, designs and IP for work delivered to you, on payment of all invoices.</p>
          <h2 className="mt-8 font-display text-2xl font-semibold text-foreground">Liability</h2>
          <p>Our liability is limited to the fees paid in the last three months. We carry professional indemnity insurance.</p>
          <h2 className="mt-8 font-display text-2xl font-semibold text-foreground">Updates</h2>
          <p>We may revise these terms; the latest version is always published here.</p>
        </div>
      </Section>
    </>
  );
}
