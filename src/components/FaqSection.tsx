import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';

const faqs = [
  { q: 'How long does it take to build a Shopify store?', a: 'Depending on complexity, most stores are completed in 3–7 days. I always agree on a timeline before starting.' },
  { q: 'Do you offer revisions?', a: 'Yes! All packages include revisions. The number depends on the package selected.' },
  { q: 'Will my store be mobile-friendly?', a: 'Absolutely. Every store I build is fully responsive and tested on mobile, tablet, and desktop.' },
  { q: 'Can you help me if I already have a store but need improvements?', a: 'Yes! I offer redesign, optimization, and add-on services for existing stores.' },
  { q: 'Do I need to buy a Shopify plan?', a: "Yes, you'll need an active Shopify subscription. I'll guide you through the setup process." },
  { q: 'How do we communicate during the project?', a: "Primarily via Fiverr inbox or WhatsApp. I'm very responsive and keep you updated throughout." },
];

const FaqSection = () => {
  const ref = useScrollAnimation();

  return (
    <section className="py-20 md:py-28" ref={ref}>
      <div className="container mx-auto px-4 md:px-6 max-w-3xl">
        <div className="text-center mb-16 animate-fade-up">
          <p className="text-primary text-sm font-semibold uppercase tracking-widest mb-3">FAQ</p>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Frequently Asked Questions</h2>
        </div>

        <div className="animate-fade-up">
          <Accordion type="single" collapsible className="space-y-3">
            {faqs.map((faq, i) => (
              <AccordionItem key={i} value={`faq-${i}`} className="glass-card rounded-xl border-none px-6">
                <AccordionTrigger className="text-foreground hover:text-primary text-left font-medium py-5 hover:no-underline">{faq.q}</AccordionTrigger>
                <AccordionContent className="text-muted-foreground pb-5">{faq.a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
};

export default FaqSection;
