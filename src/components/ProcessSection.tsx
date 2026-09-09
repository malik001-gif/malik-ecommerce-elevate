import { Search, Map, Code, Eye, Rocket } from 'lucide-react';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import processImg from '@/assets/process.jpg';

const steps = [
  { num: '01', icon: Search, title: 'Discovery', desc: 'We understand your business, products and goals.' },
  { num: '02', icon: Map, title: 'Strategy', desc: 'I identify what your store needs to improve.' },
  { num: '03', icon: Code, title: 'Build / Optimize', desc: 'I implement the design, functionality and optimization.' },
  { num: '04', icon: Eye, title: 'Review', desc: 'We go through the work and make adjustments.' },
  { num: '05', icon: Rocket, title: 'Launch', desc: 'Your optimized store is ready to move forward.' },
];

const ProcessSection = () => {
  const ref = useScrollAnimation();

  const go = (href: string) => document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });

  return (
    <section id="process" className="py-20 md:py-28" ref={ref}>
      <div className="container mx-auto px-4 md:px-6">
        {/* Heading + image */}
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center mb-16">
          <div className="animate-fade-up">
            <p className="text-primary text-sm font-semibold uppercase tracking-widest mb-3">Your Process</p>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground leading-tight mb-6">
              From Idea to a Store <span className="text-gradient">You're Proud Of</span>
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-8">
              Working together should feel easy and transparent. Here's the simple path I follow to take your store from
              a rough idea to a polished, ready-to-sell business — with you involved at every meaningful step.
            </p>
            <button
              onClick={() => go('#contact')}
              className="inline-flex items-center px-8 py-3.5 bg-primary text-primary-foreground font-semibold rounded-full hover:scale-105 transition-transform glow-teal"
            >
              Start Your Project
            </button>
          </div>

          <div className="animate-fade-up">
            <div className="relative">
              <div className="absolute -inset-4 rounded-3xl bg-gradient-to-br from-primary/15 via-secondary/15 to-transparent blur-2xl" />
              <div className="relative gradient-border rounded-3xl overflow-hidden glass-card">
                <img
                  src={processImg}
                  alt="Planning workspace with wireframes, laptop and color swatches for a Shopify store build"
                  loading="lazy"
                  width={1280}
                  height={960}
                  className="w-full h-auto object-cover aspect-[4/3]"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Steps */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-6">
          {steps.map((step, i) => (
            <div
              key={step.num}
              className="animate-fade-up glass-card rounded-2xl p-6 text-center relative hover:border-primary/30 hover:-translate-y-1 transition-all"
            >
              {i < steps.length - 1 && (
                <div className="hidden lg:block absolute top-1/2 -right-3 w-6 h-[2px] bg-gradient-to-r from-primary/40 to-transparent" />
              )}
              <div className="text-4xl font-bold text-primary/20 mb-3">{step.num}</div>
              <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
                <step.icon className="text-primary" size={26} />
              </div>
              <h3 className="text-base font-semibold text-foreground mb-2">{step.title}</h3>
              <p className="text-muted-foreground text-sm">{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProcessSection;
