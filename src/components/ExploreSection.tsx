import { ArrowUpRight } from 'lucide-react';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';

const links = [
  { title: 'Services', desc: 'Shopify design, CRO, SEO and store setup.', href: '#services' },
  { title: 'Portfolio', desc: "Live Shopify stores I've built and scaled.", href: '#portfolio' },
  { title: 'Plans & Pricing', desc: 'Packages for every stage of your store.', href: '#pricing' },
  { title: 'Client Reviews', desc: 'What store owners say about my work.', href: '#testimonials' },
  { title: 'Resources', desc: 'Free Shopify growth guides & playbooks.', href: '#resources' },
  { title: 'Free Store Audit', desc: 'A walkthrough of what is costing you sales.', href: '#audit' },
  { title: 'About Malik', desc: 'The story behind the stores I build.', href: '#about' },
  { title: 'Book a Consultation', desc: 'WhatsApp, email or Fiverr — your pick.', href: '#contact' },
];

const ExploreSection = () => {
  const ref = useScrollAnimation();

  const go = (href: string) => document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });

  return (
    <section className="py-20 md:py-28" ref={ref}>
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-14 animate-fade-up">
          <p className="text-primary text-sm font-semibold uppercase tracking-widest mb-3">Explore the site</p>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Everything in One Place</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Jump straight to the section you need — services, results, pricing, reviews and free guides.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {links.map((l) => (
            <button
              key={l.title}
              onClick={() => go(l.href)}
              className="animate-fade-up glass-card rounded-2xl p-6 text-left hover:border-primary/30 hover:-translate-y-1 transition-all group"
            >
              <div className="flex items-start justify-between gap-3 mb-2">
                <span className="font-semibold text-foreground">{l.title}</span>
                <ArrowUpRight className="text-primary opacity-60 group-hover:opacity-100 transition-opacity" size={18} />
              </div>
              <p className="text-sm text-muted-foreground">{l.desc}</p>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ExploreSection;
