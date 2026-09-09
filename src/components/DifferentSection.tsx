import { Target, Eye, Heart, ArrowRight } from 'lucide-react';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import differentiatorImg from '@/assets/differentiator.jpg';

const pillars = [
  { icon: Target, title: 'Built to Convert', desc: 'Every layout, color and CTA is chosen to guide shoppers toward a purchase — not just to look pretty.' },
  { icon: Eye, title: 'Trust by Design', desc: 'Clean structure, clear policies and social proof that make first-time visitors feel safe buying.' },
  { icon: Heart, title: 'A Frictionless Journey', desc: 'From landing page to checkout, I remove every obstacle that quietly costs you sales.' },
];

const DifferentSection = () => {
  const ref = useScrollAnimation();

  const go = (href: string) => document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });

  return (
    <section id="different" className="py-20 md:py-28" ref={ref}>
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Image */}
          <div className="animate-fade-up order-1 lg:order-none">
            <div className="relative">
              <div className="absolute -inset-4 rounded-3xl bg-gradient-to-br from-primary/15 via-secondary/15 to-transparent blur-2xl" />
              <div className="relative gradient-border rounded-3xl overflow-hidden glass-card">
                <img
                  src={differentiatorImg}
                  alt="Malik building a Shopify store on a laptop in a modern workspace"
                  loading="lazy"
                  width={1280}
                  height={960}
                  className="w-full h-auto object-cover aspect-[4/3]"
                />
              </div>
              {/* Floating stat card */}
              <div className="absolute -bottom-6 -left-4 md:left-8 glass-card-elevated rounded-2xl p-4 flex items-center gap-3 max-w-[230px]">
                <div className="w-11 h-11 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                  <Target className="text-primary" size={22} />
                </div>
                <div>
                  <div className="text-lg font-bold text-foreground leading-tight">Results first</div>
                  <div className="text-xs text-muted-foreground">Design that sells</div>
                </div>
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="animate-fade-up">
            <p className="text-primary text-sm font-semibold uppercase tracking-widest mb-3">What Makes Me Different?</p>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground leading-tight mb-6">
              I Care About More Than <span className="text-gradient">Making Your Store Look Good.</span>
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-8">
              Looking good is the bare minimum. My real goal is to build a store that gives your customers confidence
              and makes the buying journey easier. When visitors trust what they see and can move through your store
              without friction, they don't just browse — they buy. That's the difference between a pretty store and a
              profitable one.
            </p>

            <div className="space-y-4 mb-10">
              {pillars.map((p) => (
                <div key={p.title} className="flex items-start gap-4 group">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0 group-hover:bg-primary/20 transition-colors">
                    <p.icon className="text-primary" size={24} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-1">{p.title}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">{p.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <button
                onClick={() => go('#portfolio')}
                className="inline-flex items-center justify-center gap-2 px-8 py-3.5 bg-primary text-primary-foreground font-semibold rounded-full hover:scale-105 transition-transform glow-teal"
              >
                See It in Action <ArrowRight size={18} />
              </button>
              <button
                onClick={() => go('#contact')}
                className="inline-flex items-center justify-center px-8 py-3.5 border-2 border-primary text-primary font-semibold rounded-full hover:bg-primary/10 hover:scale-105 transition-all"
              >
                Work With Me
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DifferentSection;
