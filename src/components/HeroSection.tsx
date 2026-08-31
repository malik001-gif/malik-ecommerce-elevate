import { Star, ShoppingBag, Zap } from 'lucide-react';
import { useCountUp } from '@/hooks/useCountUp';

const HeroSection = () => {
  const projects = useCountUp(50);
  const satisfaction = useCountUp(100);

  return (
    <section id="home" className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Floating dots */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <div key={i} className="absolute w-1 h-1 bg-primary/20 rounded-full" style={{ left: `${Math.random() * 100}%`, top: `${Math.random() * 100}%`, animation: `pulse-dot ${2 + Math.random() * 3}s ease-in-out infinite ${Math.random() * 2}s` }} />
        ))}
      </div>

      <div className="container mx-auto px-4 md:px-6">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium mb-6">
              <Star size={14} fill="currentColor" /> Fiverr Level 2 Seller
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground leading-tight mb-6">
              I Build Shopify Stores That <span className="text-gradient">Actually Sell</span>
            </h1>

            <p className="text-muted-foreground text-lg max-w-xl mx-auto lg:mx-0 mb-8">
              Hi, I'm Malik — a professional Shopify expert helping brands launch, optimize, and scale their e-commerce stores. Trusted by store owners worldwide.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-12">
              <a href="#portfolio" className="px-8 py-3.5 bg-primary text-primary-foreground font-semibold rounded-full hover:scale-105 transition-transform glow-teal text-center">
                View My Work
              </a>
              <a href="https://fiverr.com/abdulmalik094" target="_blank" rel="noopener noreferrer" className="px-8 py-3.5 border-2 border-primary text-primary font-semibold rounded-full hover:bg-primary/10 hover:scale-105 transition-all text-center">
                Hire Me on Fiverr
              </a>
            </div>

            <div ref={projects.ref} className="flex flex-wrap justify-center lg:justify-start gap-8">
              <div className="text-center">
                <div className="text-3xl font-bold text-foreground">{projects.count}+</div>
                <div className="text-sm text-muted-foreground">Projects Delivered</div>
              </div>
              <div ref={satisfaction.ref} className="text-center">
                <div className="text-3xl font-bold text-foreground">{satisfaction.count}%</div>
                <div className="text-sm text-muted-foreground">Client Satisfaction</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-primary">Level 2</div>
                <div className="text-sm text-muted-foreground">Fiverr Seller</div>
              </div>
            </div>
          </div>

          <div className="hidden lg:flex flex-col items-center gap-6">
            <div className="glass-card rounded-2xl p-6 animate-float flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center"><ShoppingBag className="text-primary" size={24} /></div>
              <div><div className="font-semibold text-foreground">Certified Shopify Expert</div><div className="text-sm text-muted-foreground">Professional store builder</div></div>
            </div>
            <div className="glass-card rounded-2xl p-6 animate-float-delay-1 flex items-center gap-4 ml-16">
              <div className="flex gap-1 text-yellow-400">{[...Array(5)].map((_, i) => <Star key={i} size={16} fill="currentColor" />)}</div>
              <span className="font-semibold text-foreground">5.0 Rating</span>
            </div>
            <div className="glass-card rounded-2xl p-6 animate-float-delay-2 flex items-center gap-4">
              <Zap className="text-primary" size={24} />
              <span className="font-semibold text-foreground">Fast Delivery | Quality Work</span>
            </div>
          </div>
        </div>
      </div>

      {/* Marquee */}
      <div className="absolute bottom-0 left-0 right-0 py-4 bg-foreground text-background border-y border-foreground overflow-hidden">
        <div className="flex animate-marquee whitespace-nowrap">
          {[...Array(2)].map((_, i) => (
            <span key={i} className="text-sm font-medium tracking-wide text-background/70 mx-4">
              Shopify Store Setup • Theme Customization • Speed Optimization • Dropshipping Setup • Product Upload • Payment Integration • Landing Page Design • App Integration •&nbsp;
            </span>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
