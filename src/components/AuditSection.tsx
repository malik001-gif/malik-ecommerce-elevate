import { useState } from 'react';
import { CheckCircle2, ArrowRight, Mail, Store, MessageCircle } from 'lucide-react';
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
    supabase.functions
      .invoke('send-audit-confirmation', { body: { email: email.trim() } })
      .then(({ error: fnError }) => {
        if (fnError) console.error('Confirmation email failed:', fnError);
      });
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
            {done ? (
              <div className="glass-card rounded-2xl p-6">
                <div className="flex items-start gap-3 mb-4">
                  <CheckCircle2 className="text-primary shrink-0 mt-0.5" size={22} />
                  <p className="text-foreground text-sm">
                    Got it! Your audit request is in. I'll review your store and get back to you shortly.
                  </p>
                </div>
                <a
                  href="https://api.whatsapp.com/send/?phone=2347010686293&text=Hi%20Malik%2C%20I%20just%20dropped%20my%20store%20link%20for%20the%20free%20audit%20%E2%80%94%20let%27s%20chat.&type=phone_number&app_absent=0"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 w-full sm:w-auto px-8 py-3.5 bg-green-500 text-background font-semibold rounded-full hover:scale-105 transition-transform"
                >
                  <MessageCircle size={18} /> Chat Me on WhatsApp Now
                </a>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-3 max-w-md">
                <div className="relative">
                  <Mail size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground" />
                  <input
                    type="email"
                    required
                    placeholder="Your email address"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full pl-11 pr-4 py-3.5 rounded-xl bg-muted border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors text-sm"
                  />
                </div>
                <div className="relative">
                  <Store size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground" />
                  <input
                    type="text"
                    placeholder="Your store link (e.g. mystore.com)"
                    value={storeLink}
                    onChange={(e) => setStoreLink(e.target.value)}
                    className="w-full pl-11 pr-4 py-3.5 rounded-xl bg-muted border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors text-sm"
                  />
                </div>
                <div className="flex flex-col sm:flex-row gap-3">
                  <button
                    type="submit"
                    disabled={loading}
                    className="inline-flex items-center justify-center gap-2 px-8 py-3.5 bg-primary text-primary-foreground font-semibold rounded-full hover:scale-105 transition-transform glow-teal disabled:opacity-60"
                  >
                    {loading ? 'Sending...' : 'Get Free Store Audit'} <ArrowRight size={18} />
                  </button>
                  <a
                    href="https://fiverr.com/abdulmalik094"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center px-8 py-3.5 border-2 border-primary text-primary font-semibold rounded-full hover:bg-primary/10 hover:scale-105 transition-all"
                  >
                    See Real Results
                  </a>
                </div>
              </form>
            )}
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
