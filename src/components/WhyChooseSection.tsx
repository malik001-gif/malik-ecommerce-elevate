import { Clock, MessageSquare, Shield, HeartHandshake } from 'lucide-react';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';

const features = [
  { icon: Clock, title: 'Fast Turnaround', desc: 'I respect deadlines. Most projects are delivered on time or ahead of schedule.' },
  { icon: MessageSquare, title: 'Clear Communication', desc: 'I keep you updated at every stage. No ghosting, no confusion — just clarity.' },
  { icon: Shield, title: 'Quality Guaranteed', desc: 'Every store I build is tested, polished, and ready to convert before delivery.' },
  { icon: HeartHandshake, title: 'Ongoing Support', desc: "I don't disappear after delivery. I offer post-project support to ensure your success." },
];

const WhyChooseSection = () => {
  const ref = useScrollAnimation();

  return (
    <section className="py-20 md:py-28" ref={ref}>
      <div className="container mx-auto px-4 md:px-6">
        <h2 className="text-3xl md:text-4xl font-bold text-foreground text-center mb-16 animate-fade-up">Why Clients Choose <span className="text-primary">Malik</span></h2>

        <div className="grid sm:grid-cols-2 gap-6 max-w-4xl mx-auto mb-16">
          {features.map((f) => (
            <div key={f.title} className="animate-fade-up glass-card rounded-2xl p-8 text-center">
              <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                <f.icon className="text-primary" size={26} />
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">{f.title}</h3>
              <p className="text-muted-foreground text-sm">{f.desc}</p>
            </div>
          ))}
        </div>

        <div className="animate-fade-up glass-card rounded-2xl p-8 md:p-12 text-center">
          <h3 className="text-2xl font-bold text-foreground mb-4">Ready to build your dream store?</h3>
          <a href="#contact" className="inline-flex px-8 py-3.5 bg-primary text-primary-foreground font-semibold rounded-full hover:scale-105 transition-transform glow-teal">
            Let's Get Started
          </a>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseSection;
