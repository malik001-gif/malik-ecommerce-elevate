import { Download, Award, Users, CheckCircle, Clock } from 'lucide-react';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { useEffect, useRef, useState } from 'react';
import logo from '@/assets/malik-ecom-logo.jpg.asset.json';


const skills = [
  { name: 'Shopify Store Setup', percent: 95 },
  { name: 'Theme Customization', percent: 90 },
  { name: 'Speed Optimization', percent: 88 },
  { name: 'Dropshipping Setup', percent: 92 },
  { name: 'Conversion Rate Optimization', percent: 85 },
  { name: 'App Integration', percent: 90 },
];

const stats = [
  { icon: Clock, label: '3+ Years Experience' },
  { icon: Users, label: '50+ Happy Clients' },
  { icon: Award, label: 'Level 2 Fiverr Seller' },
  { icon: CheckCircle, label: '100% Job Success' },
];

const SkillBar = ({ name, percent }: { name: string; percent: number }) => {
  const [width, setWidth] = useState(0);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setWidth(percent); },
      { threshold: 0.5 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [percent]);

  return (
    <div ref={ref}>
      <div className="flex justify-between text-sm mb-1">
        <span className="text-foreground">{name}</span>
        <span className="text-primary font-medium">{percent}%</span>
      </div>
      <div className="h-2.5 bg-muted rounded-full overflow-hidden">
        <div className="h-full bg-gradient-to-r from-primary to-secondary rounded-full transition-all duration-1000 ease-out" style={{ width: `${width}%` }} />
      </div>
    </div>
  );
};

const AboutSection = () => {
  const sectionRef = useScrollAnimation();

  return (
    <section id="about" className="py-20 md:py-28" ref={sectionRef}>
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          <div className="animate-fade-up">
            <div className="aspect-square max-w-md mx-auto rounded-2xl gradient-border overflow-hidden bg-card flex items-center justify-center p-8 relative">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,hsl(var(--primary)/0.18),transparent_65%)]" />
              <img src={logo.url} alt="Malik Ecom logo" loading="lazy" className="relative w-full h-full object-contain drop-shadow-[0_0_35px_hsl(var(--primary)/0.35)]" />
            </div>
          </div>


          <div className="animate-fade-up">
            <p className="text-primary text-sm font-semibold uppercase tracking-widest mb-3">About Me</p>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">Turning Your E-commerce Vision Into Reality</h2>
            <p className="text-muted-foreground leading-relaxed mb-8">
              I'm Malik, a dedicated Shopify freelancer based in Nigeria with years of hands-on experience helping entrepreneurs and business owners build powerful online stores. As a proud Fiverr Level 2 Seller, I've worked with clients across the globe to create stores that not only look great — but convert visitors into customers. My approach is simple: understand your goals, build with precision, and deliver results that matter.
            </p>

            <div className="grid grid-cols-2 gap-4 mb-10">
              {stats.map((stat) => (
                <div key={stat.label} className="glass-card rounded-xl p-4 text-center hover:border-primary/20 transition-all">
                  <stat.icon className="text-primary mx-auto mb-2" size={24} />
                  <span className="text-sm font-medium text-foreground">{stat.label}</span>
                </div>
              ))}
            </div>

            <div className="space-y-5 mb-8">
              {skills.map((skill) => <SkillBar key={skill.name} {...skill} />)}
            </div>

            <a href="https://fiverr.com/abdulmalik094" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground font-semibold rounded-full hover:scale-105 transition-transform glow-teal-sm">
              <Download size={18} /> Download Resume
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
