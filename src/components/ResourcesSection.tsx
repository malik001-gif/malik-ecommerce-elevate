import { BookOpen, Download, FileText, Rocket } from 'lucide-react';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';

const resources = [
  {
    icon: Rocket,
    title: 'Shopify Launch Checklist',
    desc: '42 checks to run before you take your store live — apps, payments, SEO, and speed.',
    tag: 'Free PDF',
  },
  {
    icon: BookOpen,
    title: "Shopify Growth Guide",
    desc: 'Architecture, SEO, performance and CRO tactics that actually scale a store.',
    tag: 'Guide',
  },
  {
    icon: FileText,
    title: 'Conversion Rate Playbook',
    desc: 'The exact product page and checkout tweaks that lifted client stores past 3%.',
    tag: 'Playbook',
  },
];

const ResourcesSection = () => {
  const ref = useScrollAnimation();

  return (
    <section id="resources" className="py-20 md:py-28 bg-navy-light" ref={ref}>
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-14 animate-fade-up">
          <p className="text-primary text-sm font-semibold uppercase tracking-widest mb-3">Resources</p>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Free Shopify Growth Resources</h2>
          <p className="text-muted-foreground">Practical guides I've written for Shopify founders — no fluff</p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {resources.map((r) => (
            <div key={r.title} className="animate-fade-up glass-card rounded-2xl p-7 flex flex-col hover:border-primary/30 transition-all">
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                <r.icon className="text-primary" size={22} />
              </div>
              <span className="self-start text-xs font-semibold px-3 py-1 rounded-full bg-secondary/15 text-secondary mb-3">{r.tag}</span>
              <h3 className="text-lg font-semibold text-foreground mb-2">{r.title}</h3>
              <p className="text-muted-foreground text-sm mb-6 flex-1">{r.desc}</p>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 text-primary text-sm font-semibold hover:gap-3 transition-all"
              >
                <Download size={15} /> Get it free
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ResourcesSection;
