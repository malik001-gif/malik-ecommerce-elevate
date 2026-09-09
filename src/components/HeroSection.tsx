import { Star, ShoppingBag, Zap } from 'lucide-react';
import { useCountUp } from '@/hooks/useCountUp';
import logoAsset from '@/assets/malik-ecom-logo.jpg.asset.json';

const HeroSection = () => {
  const projects = useCountUp(50);
  const satisfaction = useCountUp(100);

  return (
    <section id="home" className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-[#050805]">
      {/* Green glow accents matching the logo */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-32 -left-32 w-[500px] h-[500px] rounded-full bg-primary/20 blur-[140px]" />
        <div className="absolute top-1/3 -right-40 w-[550px] h-[550px] rounded-full bg-primary/15 blur-[160px]" />
        {[...Array(20)].map((_, i) => (
          <div key={i} className="absolute w-1 h-1 bg-primary/30 rounded-full" style={{ left: `${Math.random() * 100}%`, top: `${Math.random() * 100}%`, animation: `pulse-dot ${2 + Math.random() * 3}s ease-in-out infinite ${Math.random() * 2}s` }} />
        ))}
      </div>

      <div className="container mx-auto px-4 md:px-6 relative">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/15 border border-primary/30 text-primary text-sm font-medium mb-6">
              <Star size={14} fill="currentColor" /> Fiverr Level 2 Seller
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6">
              I Build Shopify Stores That <span className="text-gradient">Actually Sell</span>
            </h1>

            <p className="text-gray-400 text-lg max-w-xl mx-auto lg:mx-0 mb-8">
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
                <div className="text-3xl font-bold text-white">{projects.count}+</div>
                <div className="text-sm text-gray-400">Projects Delivered</div>
              </div>
              <div ref={satisfaction.ref} className="text-center">
                <div className="text-3xl font-bold text-white">{satisfaction.count}%</div>
                <div className="text-sm text-gray-400">Client Satisfaction</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-primary">Level 2</div>
                <div className="text-sm text-gray-400">Fiverr Seller</div>
              </div>
            </div>
          </div>

          {/* Logo showcase */}
          <div className="flex flex-col items-center gap-6">
            <div className="relative animate-float">
              <div className="absolute inset-0 rounded-full bg-primary/30 blur-3xl scale-110" />
              <img
                src={logoAsset.url}
                alt="Malik Ecom logo — Build, Grow, Scale"
                className="relative w-64 h-64 md:w-80 md:h-80 rounded-full object-cover border-2 border-primary/40 shadow-2xl"
              />
            </div>
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="glass-card rounded-2xl px-5 py-4 animate-float-delay-1 flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-primary/15 flex items-center justify-center"><ShoppingBag className="text-primary" size={20} /></div>
                <div><div className="font-semibold text-white text-sm">Certified Shopify Expert</div><div className="text-xs text-gray-400">Professional store builder</div></div>
              </div>
              <div className="glass-card rounded-2xl px-5 py-4 animate-float-delay-2 flex items-center gap-3">
                <div className="flex gap-0.5 text-yellow-400">{[...Array(5)].map((_, i) => <Star key={i} size={14} fill="currentColor" />)}</div>
                <span className="font-semibold text-white text-sm">5.0 Rating</span>
              </div>
              <div className="glass-card rounded-2xl px-5 py-4 animate-float flex items-center gap-3">
                <Zap className="text-primary" size={20} />
                <span className="font-semibold text-white text-sm">Fast Delivery | Quality Work</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Marquee */}
      <div className="absolute bottom-0 left-0 right-0 py-4 bg-primary text-primary-foreground overflow-hidden">
        <div className="flex animate-marquee whitespace-nowrap">
          {[...Array(2)].map((_, i) => (
            <span key={i} className="text-sm font-semibold tracking-wide text-primary-foreground/80 mx-4">
              Shopify Store Setup • Theme Customization • Speed Optimization • Dropshipping Setup • Product Upload • Payment Integration • Landing Page Design • App Integration •&nbsp;
            </span>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
