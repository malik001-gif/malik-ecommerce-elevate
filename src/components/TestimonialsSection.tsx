import { useState, useEffect } from 'react';
import { Star, ChevronLeft, ChevronRight, ExternalLink } from 'lucide-react';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';

const testimonials = [
  {
    quote: "Malik delivered exactly what I envisioned. My store looks amazing and sales have increased since launch. Highly recommend!",
    name: 'Sarah T.',
    country: 'USA',
    initials: 'ST',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=120&h=120&fit=crop&crop=face',
    storeUrl: 'https://fiverr.com/abdulmalik094',
    storeName: 'Fashion Boutique',
  },
  {
    quote: "Professional, fast, and communicative. Malik set up my entire dropshipping store in record time. Will hire again!",
    name: 'James O.',
    country: 'UK',
    initials: 'JO',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=120&h=120&fit=crop&crop=face',
    storeUrl: 'https://fiverr.com/abdulmalik094',
    storeName: 'Electronics Hub',
  },
  {
    quote: "I was struggling with my store speed. Malik optimized it from a 38 to a 90 score. My bounce rate dropped dramatically!",
    name: 'Amina K.',
    country: 'UAE',
    initials: 'AK',
    image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=120&h=120&fit=crop&crop=face',
    storeUrl: 'https://fiverr.com/abdulmalik094',
    storeName: 'Beauty Essentials',
  },
  {
    quote: "Best Shopify freelancer I've worked with. Patient, skilled, and genuinely cares about your results.",
    name: 'Lisa M.',
    country: 'Canada',
    initials: 'LM',
    image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=120&h=120&fit=crop&crop=face',
    storeUrl: 'https://fiverr.com/abdulmalik094',
    storeName: 'Home Décor',
  },
  {
    quote: "Malik redesigned my beauty store completely. The new look is stunning and conversions have gone up 40%.",
    name: 'Fatima R.',
    country: 'Nigeria',
    initials: 'FR',
    image: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=120&h=120&fit=crop&crop=face',
    storeUrl: 'https://fiverr.com/abdulmalik094',
    storeName: 'Glow Cosmetics',
  },
];

const TestimonialsSection = () => {
  const [current, setCurrent] = useState(0);
  const ref = useScrollAnimation();

  useEffect(() => {
    const timer = setInterval(() => setCurrent((c) => (c + 1) % testimonials.length), 5000);
    return () => clearInterval(timer);
  }, []);

  const t = testimonials[current];

  return (
    <section id="testimonials" className="py-20 md:py-28 bg-navy-light" ref={ref}>
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-16 animate-fade-up">
          <p className="text-primary text-sm font-semibold uppercase tracking-widest mb-3">Testimonials</p>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">What Clients Say</h2>
          <p className="text-muted-foreground">Real feedback from real store owners I've worked with</p>
        </div>

        <div className="max-w-3xl mx-auto animate-fade-up">
          <div className="glass-card-elevated rounded-2xl p-8 md:p-12 text-center relative">
            <div className="w-20 h-20 rounded-full mx-auto mb-6 overflow-hidden border-2 border-primary/40 shadow-lg">
              <img
                src={t.image}
                alt={t.name}
                className="w-full h-full object-cover"
                loading="lazy"
              />
            </div>
            <div className="flex justify-center gap-1 mb-4">
              {[...Array(5)].map((_, i) => <Star key={i} size={18} className="text-yellow-400" fill="currentColor" />)}
            </div>
            <p className="text-foreground text-lg md:text-xl leading-relaxed mb-6 italic">"{t.quote}"</p>
            <p className="font-semibold text-foreground text-lg">{t.name}</p>
            <p className="text-sm text-muted-foreground mb-3">{t.country}</p>
            <a
              href={t.storeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-primary text-sm font-medium hover:underline"
            >
              <ExternalLink size={14} /> View {t.storeName} Store
            </a>

            <button onClick={() => setCurrent((c) => (c - 1 + testimonials.length) % testimonials.length)} className="absolute left-2 md:left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full glass-card flex items-center justify-center text-foreground hover:text-primary hover:border-primary/30 transition-all">
              <ChevronLeft size={20} />
            </button>
            <button onClick={() => setCurrent((c) => (c + 1) % testimonials.length)} className="absolute right-2 md:right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full glass-card flex items-center justify-center text-foreground hover:text-primary hover:border-primary/30 transition-all">
              <ChevronRight size={20} />
            </button>
          </div>

          <div className="flex justify-center gap-2 mt-6">
            {testimonials.map((_, i) => (
              <button key={i} onClick={() => setCurrent(i)} className={`h-2.5 rounded-full transition-all duration-300 ${i === current ? 'bg-primary w-8' : 'bg-muted-foreground/30 w-2.5 hover:bg-muted-foreground/50'}`} />
            ))}
          </div>

          <div className="text-center mt-8">
            <p className="text-sm text-muted-foreground mb-3">All reviews verified on Fiverr</p>
            <a href="https://fiverr.com/abdulmalik094" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-6 py-2.5 border-2 border-primary text-primary text-sm font-semibold rounded-full hover:bg-primary/10 transition-all">
              <ExternalLink size={14} /> View all reviews on Fiverr
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
