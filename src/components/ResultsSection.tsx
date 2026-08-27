import { TrendingUp, ShoppingCart, Percent, Award } from 'lucide-react';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';

const bigStats = [
  { value: '$2M+', label: 'Revenue Generated' },
  { value: '200+', label: 'Stores Built & Scaled' },
  { value: '60 Days', label: 'Avg. Time to Scale' },
  { value: '5.0★', label: 'Client Rating' },
];

const cards = [
  {
    icon: TrendingUp,
    label: 'Monthly Revenue',
    value: '$53,865',
    note: '↑ +127% vs last month',
  },
  {
    icon: Percent,
    label: 'Conversion Rate',
    value: '3.99%',
    note: 'Industry average is 1.4%',
  },
  {
    icon: ShoppingCart,
    label: 'Orders Today',
    value: '171',
    note: '🔥 Client personal best',
  },
];

const press = ['FOX', 'USA TODAY', 'DIGITAL JOURNAL', 'MARKETWATCH', 'NCN'];

const ResultsSection = () => {
  const ref = useScrollAnimation();

  return (
    <section id="results" className="py-20 md:py-28 bg-navy-light" ref={ref}>
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-14 animate-fade-up">
          <p className="text-primary text-sm font-semibold uppercase tracking-widest mb-3">Results</p>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Real Numbers From Real Stores</h2>
          <p className="text-muted-foreground">Snapshots from dashboards of stores I've built and optimized</p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {bigStats.map((s) => (
            <div key={s.label} className="animate-fade-up glass-card rounded-2xl p-6 text-center">
              <div className="text-3xl md:text-4xl font-bold text-gradient-static mb-1">{s.value}</div>
              <div className="text-xs md:text-sm text-muted-foreground">{s.label}</div>
            </div>
          ))}
        </div>

        <div className="grid md:grid-cols-3 gap-6 mb-14">
          {cards.map((c) => (
            <div key={c.label} className="animate-fade-up glass-card-elevated rounded-2xl p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                  <c.icon className="text-primary" size={20} />
                </div>
                <span className="text-sm text-muted-foreground">{c.label}</span>
              </div>
              <div className="text-3xl font-bold text-foreground mb-2">{c.value}</div>
              <div className="text-sm text-primary">{c.note}</div>
              <div className="mt-4 h-1.5 w-full rounded-full bg-muted overflow-hidden">
                <div className="h-full w-3/4 rounded-full bg-gradient-to-r from-primary to-secondary" />
              </div>
            </div>
          ))}
        </div>

        <div className="animate-fade-up text-center">
          <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground mb-5 flex items-center justify-center gap-2">
            <Award size={14} className="text-primary" /> As featured on
          </p>
          <div className="flex flex-wrap justify-center items-center gap-6 md:gap-10">
            {press.map((p) => (
              <span key={p} className="text-base md:text-lg font-bold tracking-wider text-muted-foreground/60">
                {p}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ResultsSection;
