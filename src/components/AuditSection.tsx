import { useState } from 'react';
import { CheckCircle2, ArrowRight, Mail, Store } from 'lucide-react';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { supabase } from '@/integrations/supabase/client';
import { toast } from 'sonner';

const includes = [
  'Store speed & Core Web Vitals report',
  'Conversion leaks on product & checkout pages',
  'SEO and product page structure review',
  'A 3-step action plan you can apply yourself',
];

const AuditSection = () => {
  const ref = useScrollAnimation();
  const [email, setEmail] = useState('');
  const [storeLink, setStoreLink] = useState('');
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setLoading(true);
    const { error } = await supabase
      .from('audit_requests')
      .insert({ email: email.trim(), store_link: storeLink.trim() || null });
    setLoading(false);
    if (error) {
      toast.error('Something went wrong. Please try again.');
      return;
    }
    setDone(true);
    setEmail('');
    setStoreLink('');
  };

  return (
    <section id="audit" className="py-20 md:py-28" ref={ref}>
      <div className="container mx-auto px-4 md:px-6">
        <div className="animate-fade-up glass-card-elevated gradient-border rounded-3xl p-8 md:p-14 grid lg:grid-cols-2 gap-10 items-center">
          <div>
            <p className="text-primary text-sm font-semibold uppercase tracking-widest mb-3">Free Store Audit</p>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Get a Free Audit of Your <span className="text-gradient">Shopify Store</span>
            </h2>
            <p className="text-muted-foreground mb-8">
              Send me your store link and I'll record a short walkthrough showing exactly what's costing you sales — no charge, no obligation.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-2 px-8 py-3.5 bg-primary text-primary-foreground font-semibold rounded-full hover:scale-105 transition-transform glow-teal"
              >
                Get Free Store Audit <ArrowRight size={18} />
              </a>
              <a
                href="https://fiverr.com/abdulmalik094"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center px-8 py-3.5 border-2 border-primary text-primary font-semibold rounded-full hover:bg-primary/10 hover:scale-105 transition-all"
              >
                See Real Results
              </a>
            </div>
          </div>

          <ul className="space-y-4">
            {includes.map((i) => (
              <li key={i} className="flex items-start gap-3 glass-card rounded-xl p-4">
                <CheckCircle2 className="text-primary shrink-0 mt-0.5" size={20} />
                <span className="text-foreground text-sm md:text-base">{i}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};

export default AuditSection;
