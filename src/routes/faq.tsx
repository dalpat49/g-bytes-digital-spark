import { createFileRoute } from "@tanstack/react-router";
import { PageHero, Section } from "@/components/site/sections";
import { faqs } from "@/lib/site-data";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

export const Route = createFileRoute("/faq")({
  head: () => ({ meta: [
    { title: "FAQ — G-Bytes" },
    { name: "description", content: "Common questions about our process, pricing and engagement models." },
    { property: "og:title", content: "G-Bytes FAQ" },
    { property: "og:description", content: "Answers to the questions we get most often." },
  ]}),
  component: () => (
    <>
      <PageHero eyebrow="FAQ" title={<>Frequently <span className="gradient-text">asked</span></>} sub="Can't find an answer? Email info@g-bytes.in and a real person will reply." />
      <Section className="pt-0">
        <div className="reveal mx-auto max-w-3xl">
          <Accordion type="single" collapsible className="space-y-3">
            {[...faqs, ...faqs].map((f, i) => (
              <AccordionItem key={i} value={`q-${i}`} className="rounded-xl border border-border bg-card/40 px-5">
                <AccordionTrigger className="text-left font-medium">{f.q}</AccordionTrigger>
                <AccordionContent className="text-muted-foreground">{f.a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </Section>
    </>
  ),
});
