import { useState } from 'react';
import { ExternalLink, FileText } from 'lucide-react';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';

const categories = ['All', 'Store Setup', 'Redesign', 'Optimization', 'Dropshipping'];

const projects = [
  { title: 'Fashion Boutique Store', desc: 'Full Shopify setup for a clothing brand.', badge: 'Store Setup', gradient: 'from-primary to-secondary', liveUrl: 'https://fiverr.com/abdulmalik094', caseUrl: 'https://fiverr.com/abdulmalik094' },
  { title: 'Electronics Dropship Store', desc: 'Dropshipping store with 500+ products automated.', badge: 'Dropshipping', gradient: 'from-secondary to-purple-500', liveUrl: 'https://fiverr.com/abdulmalik094', caseUrl: 'https://fiverr.com/abdulmalik094' },
  { title: 'Beauty & Cosmetics Store', desc: 'Custom theme redesign with CRO improvements.', badge: 'Redesign', gradient: 'from-pink-500 to-rose-500', liveUrl: 'https://fiverr.com/abdulmalik094', caseUrl: 'https://fiverr.com/abdulmalik094' },
  { title: 'Health & Wellness Store', desc: 'Speed optimization, from 42 to 91 PageSpeed score.', badge: 'Optimization', gradient: 'from-primary to-emerald-400', liveUrl: 'https://fiverr.com/abdulmalik094', caseUrl: 'https://fiverr.com/abdulmalik094' },
  { title: 'Home Décor Store', desc: 'Complete brand + store setup from scratch.', badge: 'Store Setup', gradient: 'from-secondary to-sky-400', liveUrl: 'https://fiverr.com/abdulmalik094', caseUrl: 'https://fiverr.com/abdulmalik094' },
  { title: 'Fitness Apparel Store', desc: 'Full store redesign and app integration.', badge: 'Redesign', gradient: 'from-orange-400 to-pink-500', liveUrl: 'https://fiverr.com/abdulmalik094', caseUrl: 'https://fiverr.com/abdulmalik094' },
];

const PortfolioSection = () => {
  const [filter, setFilter] = useState('All');
  const ref = useScrollAnimation();
  const filtered = filter === 'All' ? projects : projects.filter((p) => p.badge === filter);

  return (
    <section id="portfolio" className="py-20 md:py-28 bg-navy-light" ref={ref}>
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-12 animate-fade-up">
          <p className="text-primary text-sm font-semibold uppercase tracking-widest mb-3">Portfolio</p>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">My Recent Work</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">A look at some of the Shopify stores I've built and transformed</p>
        </div>

        <div className="flex flex-wrap justify-center gap-3 mb-10 animate-fade-up">
          {categories.map((cat) => (
            <button key={cat} onClick={() => setFilter(cat)} className={`px-5 py-2 rounded-full text-sm font-medium transition-all ${filter === cat ? 'bg-primary text-primary-foreground glow-teal-sm' : 'glass-card text-muted-foreground hover:text-foreground hover:border-primary/20'}`}>
              {cat}
            </button>
          ))}
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((p) => (
            <div key={p.title} className="animate-fade-up glass-card rounded-2xl overflow-hidden group hover:border-primary/30 transition-all duration-300 hover:-translate-y-1">
              <div className={`h-48 bg-gradient-to-br ${p.gradient} relative overflow-hidden`}>
                <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/50 transition-all flex items-center justify-center opacity-0 group-hover:opacity-100">
                  <a href={p.liveUrl} target="_blank" rel="noopener noreferrer" className="px-5 py-2 bg-primary text-primary-foreground text-sm font-semibold rounded-full hover:scale-105 transition-transform">
                    View Store
                  </a>
                </div>
              </div>
              <div className="p-6">
                <span className="inline-block px-3 py-1 bg-secondary/20 text-secondary text-xs font-semibold rounded-full mb-3">{p.badge}</span>
                <h3 className="text-lg font-semibold text-foreground mb-2">{p.title}</h3>
                <p className="text-muted-foreground text-sm mb-4">{p.desc}</p>
                <div className="flex gap-4">
                  <a href={p.liveUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-sm text-primary font-medium hover:underline">
                    <ExternalLink size={14} /> View Live
                  </a>
                  <a href={p.caseUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-sm text-muted-foreground font-medium hover:text-foreground">
                    <FileText size={14} /> Case Study
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-10">
          <a href="https://fiverr.com/abdulmalik094" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-8 py-3 border-2 border-primary text-primary font-semibold rounded-full hover:bg-primary/10 transition-all">
            See More Projects <ExternalLink size={16} />
          </a>
        </div>
      </div>
    </section>
  );
};

export default PortfolioSection;
