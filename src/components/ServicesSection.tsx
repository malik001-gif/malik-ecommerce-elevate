import { Store, Palette, Zap, Package, Puzzle, TrendingUp } from 'lucide-react';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import storeSetupImg from '@/assets/services/store-setup.jpg';
import themeDesignImg from '@/assets/services/theme-design.jpg';
import speedImg from '@/assets/services/speed.jpg';
import dropshippingImg from '@/assets/services/dropshipping.jpg';
import appsImg from '@/assets/services/apps.jpg';
import croImg from '@/assets/services/cro.jpg';

const services = [
  { icon: Store, img: storeSetupImg, title: 'Shopify Store Setup', desc: 'Build your complete Shopify store from scratch, including theme installation, product upload, and essential configurations.' },
  { icon: Palette, img: themeDesignImg, title: 'Custom Theme Design', desc: 'Get a stunning, conversion-focused storefront that represents your brand identity and stands out from competitors.' },
  { icon: Zap, img: speedImg, title: 'Speed Optimization', desc: 'Supercharge your store loading speed to reduce bounce rates, improve SEO, and enhance customer experience.' },
  { icon: Package, img: dropshippingImg, title: 'Dropshipping Setup', desc: 'Full dropshipping store setup with supplier integration, product research support, and automation.' },
  { icon: Puzzle, img: appsImg, title: 'App Integration', desc: 'Seamlessly integrate powerful Shopify apps — email marketing, reviews, upsells, loyalty programs, and more.' },
  { icon: TrendingUp, img: croImg, title: 'Conversion Rate Optimization', desc: "Audit and optimize your store's checkout flow, product pages, and UX to turn more visitors into buyers." },
];

const ServicesSection = () => {
  const ref = useScrollAnimation();

  return (
    <section id="services" className="py-20 md:py-28 bg-navy-light" ref={ref}>
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-16 animate-fade-up">
          <p className="text-primary text-sm font-semibold uppercase tracking-widest mb-3">Services</p>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">What I Can Do For You</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">Comprehensive Shopify solutions tailored to grow your business</p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((s) => (
            <a
              key={s.title}
              href="#contact"
              className="animate-fade-up glass-card rounded-2xl overflow-hidden group hover:border-primary/40 transition-all duration-300 hover:-translate-y-1 block"
            >
              <div className="relative h-44 overflow-hidden">
                <img src={s.img} alt={s.title} loading="lazy" width={768} height={512} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-card via-card/40 to-transparent" />
                <div className="absolute bottom-3 left-4 w-11 h-11 rounded-xl bg-primary/15 border border-primary/30 backdrop-blur-sm flex items-center justify-center">
                  <s.icon className="text-primary" size={22} />
                </div>
              </div>
              <div className="p-7 pt-5">
                <h3 className="text-xl font-semibold text-foreground mb-3">{s.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed mb-4">{s.desc}</p>
                <span className="text-primary text-sm font-medium group-hover:underline">Get Started →</span>
              </div>
            </a>
          ))}
        </div>

      </div>
    </section>
  );
};

export default ServicesSection;
