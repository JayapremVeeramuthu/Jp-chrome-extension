import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import AnimatedSection from "./AnimatedSection";

const faqs = [
  { q: "Is it free?", a: "Yes, completely free. No subscriptions, no hidden costs." },
  { q: "Is it safe?", a: "Absolutely. No data leaves your browser. No tracking, no analytics, no cloud." },
  { q: "Can I uninstall it?", a: "Anytime. Just go to chrome://extensions and remove it. Your default New Tab comes right back." },
  { q: "Does it slow down Chrome?", a: "Not at all. Zenver OS is lightweight and loads instantly." },
  { q: "Does it need internet?", a: "Only for live features like search and weather. Everything else works offline." },
];

const FAQSection = () => (
  <section className="section-padding">
    <div className="max-w-2xl mx-auto">
      <AnimatedSection className="text-center mb-12">
        <h2 className="text-3xl md:text-5xl font-bold mb-4">
          Frequently Asked <span className="gradient-text">Questions</span>
        </h2>
      </AnimatedSection>

      <AnimatedSection>
        <Accordion type="single" collapsible className="space-y-3">
          {faqs.map((faq, i) => (
            <AccordionItem key={i} value={`faq-${i}`} className="glass-panel px-6 border-0">
              <AccordionTrigger className="text-foreground font-medium hover:no-underline py-5">
                {faq.q}
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground pb-5">
                {faq.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </AnimatedSection>
    </div>
  </section>
);

export default FAQSection;
