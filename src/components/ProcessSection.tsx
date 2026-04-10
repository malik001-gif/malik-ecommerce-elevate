import { Search, Map, Code, Rocket } from 'lucide-react';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';

const steps = [
  { num: '01', icon: Search, title: 'Discovery', desc: 'We discuss your goals, target audience, brand vision, and project requirements in detail.' },
  { num: '02', icon: Map, title: 'Planning', desc: 'I create a clear project roadmap with timeline, milestones, and deliverables agreed upfront.' },
  { num: '03', icon: Code, title: 'Development', desc: 'I build your store with precision, keeping you updated with progress at every stage.' },
  { num: '04', icon: Rocket, title: 'Launch & Support', desc: 'After testing and your approval, we go live! I stay available for post-launch support.' },
];

const ProcessSection = () => {
  const ref = useScrollAnimation();

  return (
    <section className="py-20 md:py-28" ref={ref}>
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-16 animate-fade-up">
          <p className="text-primary text-sm font-semibold uppercase tracking-widest mb-3">Process</p>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">My Work Process</h2>
          <p className="text-muted-foreground">Simple, transparent, and results-driven from day one</p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, i) => (
            <div key={step.num} className="animate-fade-up text-center relative">
              {i < steps.length - 1 && (
                <div className="hidden lg:block absolute top-10 left-[60%] w-[80%] h-[2px] bg-gradient-to-r from-primary/40 to-transparent" />
              )}
              <div className="text-5xl font-bold text-primary/20 mb-4">{step.num}</div>
              <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
                <step.icon className="text-primary" size={28} />
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">{step.title}</h3>
              <p className="text-muted-foreground text-sm">{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProcessSection;
