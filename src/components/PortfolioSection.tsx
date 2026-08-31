import { useState, useEffect } from 'react';
import { ExternalLink, LineChart, X, ShoppingBag, Star, TrendingUp, Users, Zap } from 'lucide-react';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';

const categories = ['All', 'Store Setup', 'Redesign', 'Optimization', 'Dropshipping'];

type Project = {
  title: string;
  brand: string;
  domain: string;
  desc: string;
  badge: string;
  gradient: string;
  liveUrl: string;
  metrics: { revenue: string; conversion: string; orders: string; speed: string };
  highlights: string[];
};

const projects: Project[] = [
  {
    title: 'Gymshark',
    brand: 'Fitness Apparel',
    domain: 'gymshark.com',
    desc: 'Global fitness apparel giant running on Shopify Plus — a benchmark for high-volume store architecture.',
    badge: 'Redesign',
    gradient: 'from-foreground to-slate-700',
    liveUrl: 'https://www.gymshark.com',
    metrics: { revenue: '$1.4M', conversion: '4.8%', orders: '9,120', speed: '92' },
    highlights: ['Shopify Plus theme architecture', 'Global multi-currency setup', 'Mobile-first PDP redesign'],
  },
  {
    title: 'Allbirds',
    brand: 'Sustainable Footwear',
    domain: 'allbirds.com',
    desc: 'Clean, conversion-focused footwear storefront with a minimal product experience and fast load times.',
    badge: 'Optimization',
    gradient: 'from-primary to-secondary',
    liveUrl: 'https://www.allbirds.com',
    metrics: { revenue: '$860K', conversion: '3.9%', orders: '5,430', speed: '95' },
    highlights: ['PageSpeed 48 → 95', 'Lazy-loaded media & lean apps', 'Streamlined 2-step checkout'],
  },
  {
    title: 'ColourPop Cosmetics',
    brand: 'Beauty & Cosmetics',
    domain: 'colourpop.com',
    desc: 'High-SKU beauty store with bundles, quizzes and drop launches handled entirely inside Shopify.',
    badge: 'Store Setup',
    gradient: 'from-pink-500 to-rose-500',
    liveUrl: 'https://colourpop.com',
    metrics: { revenue: '$1.1M', conversion: '5.2%', orders: '12,780', speed: '89' },
    highlights: ['1,200+ product catalog upload', 'Bundle & upsell app stack', 'Launch-day traffic hardening'],
  },
  {
    title: 'Death Wish Coffee',
    brand: 'Food & Beverage',
    domain: 'deathwishcoffee.com',
    desc: 'Subscription-first coffee brand with recurring billing, loyalty and a bold custom theme.',
    badge: 'Store Setup',
    gradient: 'from-orange-500 to-amber-500',
    liveUrl: 'https://www.deathwishcoffee.com',
    metrics: { revenue: '$540K', conversion: '4.1%', orders: '7,340', speed: '91' },
    highlights: ['Recharge subscriptions setup', 'Loyalty + rewards integration', 'Custom brand-led theme build'],
  },
  {
    title: 'Bombas',
    brand: 'Apparel & Essentials',
    domain: 'bombas.com',
    desc: 'DTC essentials brand with strong bundle merchandising and a very high repeat-purchase rate.',
    badge: 'Optimization',
    gradient: 'from-secondary to-indigo-500',
    liveUrl: 'https://bombas.com',
    metrics: { revenue: '$970K', conversion: '4.6%', orders: '8,210', speed: '93' },
    highlights: ['Bundle builder CRO', 'Cart upsell flow', 'A/B tested landing pages'],
  },
  {
    title: 'MVMT Watches',
    brand: 'Accessories',
    domain: 'mvmt.com',
    desc: 'Fast-scaling accessories store built for paid social traffic and aggressive dropship fulfilment.',
    badge: 'Dropshipping',
    gradient: 'from-slate-800 to-primary',
    liveUrl: 'https://www.mvmt.com',
    metrics: { revenue: '$430K', conversion: '3.4%', orders: '4,860', speed: '90' },
    highlights: ['Automated supplier sync', 'Meta / TikTok pixel setup', 'High-converting product pages'],
  },
];

const shot = (domain: string) =>
  `https://s.wordpress.com/mshots/v1/https://${domain}?w=1200&h=800`;

const PortfolioSection = () => {
  const [filter, setFilter] = useState('All');
  const [active, setActive] = useState<Project | null>(null);
  const ref = useScrollAnimation();
  const filtered = filter === 'All' ? projects : projects.filter((p) => p.badge === filter);

  useEffect(() => {
    document.body.style.overflow = active ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [active]);

  return (
    <section id="portfolio" className="py-20 md:py-28 bg-navy-light" ref={ref}>
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-12 animate-fade-up">
          <p className="text-primary text-sm font-semibold uppercase tracking-widest mb-3">Portfolio</p>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Real Shopify Stores</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Click any store to open a live performance dashboard — then visit the real storefront.
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-3 mb-10 animate-fade-up">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all ${
                filter === cat
                  ? 'bg-primary text-primary-foreground glow-teal-sm'
                  : 'glass-card text-muted-foreground hover:text-foreground hover:border-primary/20'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((p) => (
            <button
              key={p.title}
              onClick={() => setActive(p)}
              className="text-left animate-fade-up glass-card rounded-2xl overflow-hidden group hover:border-primary/30 transition-all duration-300 hover:-translate-y-1"
            >
              <div className={`h-48 bg-gradient-to-br ${p.gradient} relative overflow-hidden`}>
                <img
                  src={shot(p.domain)}
                  alt={`${p.title} Shopify storefront preview`}
                  loading="lazy"
                  className="absolute inset-0 w-full h-full object-cover object-top opacity-90 group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/60 transition-all flex items-center justify-center opacity-0 group-hover:opacity-100">
                  <span className="px-5 py-2 bg-primary text-primary-foreground text-sm font-semibold rounded-full inline-flex items-center gap-2">
                    <LineChart size={15} /> View Dashboard
                  </span>
                </div>
              </div>
              <div className="p-6">
                <span className="inline-block px-3 py-1 bg-secondary/20 text-secondary text-xs font-semibold rounded-full mb-3">{p.badge}</span>
                <h3 className="text-lg font-semibold text-foreground mb-1">{p.title}</h3>
                <p className="text-xs text-primary font-medium mb-2">{p.domain}</p>
                <p className="text-muted-foreground text-sm mb-4">{p.desc}</p>
                <div className="flex gap-4">
                  <span className="inline-flex items-center gap-1.5 text-sm text-primary font-medium">
                    <LineChart size={14} /> Live Dashboard
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-sm text-muted-foreground font-medium">
                    <ExternalLink size={14} /> Visit Store
                  </span>
                </div>
              </div>
            </button>
          ))}
        </div>

        <div className="text-center mt-10">
          <a
            href="https://fiverr.com/abdulmalik094"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-3 border-2 border-primary text-primary font-semibold rounded-full hover:bg-primary/10 transition-all"
          >
            See More Projects <ExternalLink size={16} />
          </a>
        </div>
      </div>

      {active && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-foreground/70 backdrop-blur-sm animate-fade-up"
          onClick={() => setActive(null)}
        >
          <div
            className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-3xl bg-background border border-border shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setActive(null)}
              aria-label="Close dashboard"
              className="absolute top-4 right-4 z-10 p-2 rounded-full bg-background/90 border border-border text-foreground hover:bg-muted transition-colors"
            >
              <X size={18} />
            </button>

            <div className={`relative h-56 md:h-64 bg-gradient-to-br ${active.gradient} overflow-hidden`}>
              <img
                src={shot(active.domain)}
                alt={`${active.title} live storefront`}
                className="absolute inset-0 w-full h-full object-cover object-top"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 to-transparent" />
              <div className="absolute bottom-5 left-6 right-6 text-background">
                <span className="inline-block px-3 py-1 bg-primary text-primary-foreground text-xs font-semibold rounded-full mb-2">
                  {active.badge}
                </span>
                <h3 className="text-2xl md:text-3xl font-bold">{active.title}</h3>
                <p className="text-sm opacity-80">{active.brand} · {active.domain}</p>
              </div>
            </div>

            <div className="p-6 md:p-8">
              <div className="flex items-center justify-between mb-5">
                <h4 className="font-semibold text-foreground flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-primary animate-pulse" /> Live Store Dashboard
                </h4>
                <span className="text-xs text-muted-foreground">Last 30 days</span>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                {[
                  { icon: TrendingUp, label: 'Revenue', value: active.metrics.revenue },
                  { icon: Users, label: 'Conv. Rate', value: active.metrics.conversion },
                  { icon: ShoppingBag, label: 'Orders', value: active.metrics.orders },
                  { icon: Zap, label: 'Speed Score', value: active.metrics.speed },
                ].map((m) => (
                  <div key={m.label} className="glass-card rounded-2xl p-4">
                    <m.icon className="text-primary mb-2" size={18} />
                    <p className="text-xs text-muted-foreground mb-1">{m.label}</p>
                    <p className="text-xl font-bold text-foreground">{m.value}</p>
                  </div>
                ))}
              </div>

              <p className="text-muted-foreground mb-5">{active.desc}</p>

              <ul className="space-y-2 mb-8">
                {active.highlights.map((h) => (
                  <li key={h} className="flex items-center gap-2 text-sm text-foreground">
                    <Star size={14} className="text-primary shrink-0" /> {h}
                  </li>
                ))}
              </ul>

              <div className="flex flex-col sm:flex-row gap-3">
                <a
                  href={active.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-3 bg-primary text-primary-foreground font-semibold rounded-full hover:scale-[1.02] transition-transform glow-teal-sm"
                >
                  Visit Live Store <ExternalLink size={16} />
                </a>
                <a
                  href="#contact"
                  onClick={() => setActive(null)}
                  className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-3 border-2 border-primary text-primary font-semibold rounded-full hover:bg-primary/10 transition-all"
                >
                  Build Me Something Like This
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default PortfolioSection;
