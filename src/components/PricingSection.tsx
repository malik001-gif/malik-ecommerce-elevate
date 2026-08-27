import { Check } from 'lucide-react';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';

const plans = [
  {
    name: 'Basic', subtitle: 'Starter Store', price: '$50', delivery: '3-day delivery', popular: false,
    features: ['5 products uploaded', 'Theme installation', 'Basic homepage setup', 'Contact form', 'Mobile responsive'],
    cta: 'Order Basic',
  },
  {
    name: 'Standard', subtitle: 'Pro Store', price: '$150', delivery: '5-day delivery', popular: true,
    features: ['Everything in Basic', '20 products uploaded', 'Custom theme design', 'Payment gateway setup', 'Shipping setup', 'Speed optimization', '1 revision'],
    cta: 'Order Standard',
  },
  {
    name: 'Premium', subtitle: 'Full Store', price: '$300', delivery: '7-day delivery', popular: false,
    features: ['Everything in Standard', 'Unlimited products', 'Custom design', 'Full app integration', 'Dropshipping setup', 'SEO setup', '3 revisions', '30-day support'],
    cta: 'Order Premium',
  },
];

const PricingSection = () => {
  const ref = useScrollAnimation();

  return (
    <section id="pricing" className="py-20 md:py-28" ref={ref}>
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-16 animate-fade-up">
          <p className="text-primary text-sm font-semibold uppercase tracking-widest mb-3">Pricing</p>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Fiverr Service Packages</h2>
          <p className="text-muted-foreground">Transparent pricing for every stage of your e-commerce journey</p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {plans.map((plan) => (
            <div key={plan.name} className={`animate-fade-up rounded-2xl p-8 relative ${plan.popular ? 'glass-card border-primary/40 shadow-[0_0_30px_rgba(0,212,170,0.15)]' : 'glass-card'}`}>
              {plan.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 bg-primary text-primary-foreground text-xs font-bold rounded-full">MOST POPULAR</div>
              )}
              <h3 className="text-xl font-bold text-foreground">{plan.name}</h3>
              <p className="text-sm text-muted-foreground mb-4">{plan.subtitle}</p>
              <div className="text-4xl font-bold text-primary mb-1">{plan.price}</div>
              <p className="text-sm text-muted-foreground mb-6">{plan.delivery}</p>
              <ul className="space-y-3 mb-8">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-center gap-2 text-sm text-foreground">
                    <Check size={16} className="text-primary flex-shrink-0" /> {f}
                  </li>
                ))}
              </ul>
              <a href="https://fiverr.com/abdulmalik094" target="_blank" rel="noopener noreferrer" className={`block text-center py-3 rounded-full font-semibold transition-all hover:scale-105 ${plan.popular ? 'bg-primary text-primary-foreground glow-teal-sm' : 'border-2 border-primary text-primary hover:bg-primary/10'}`}>
                {plan.cta}
              </a>
            </div>
          ))}
        </div>

        <p className="text-center text-sm text-muted-foreground mt-8">Custom projects available. <a href="#contact" className="text-primary hover:underline">Contact me</a> for a personalized quote.</p>
      </div>
    </section>
  );
};

export default PricingSection;
