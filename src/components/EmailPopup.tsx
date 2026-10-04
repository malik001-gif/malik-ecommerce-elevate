import { useState, useEffect } from 'react';
import { X, Mail, Gift, ArrowRight, Store, MessageCircle } from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';
import { toast } from 'sonner';

const EmailPopup = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [email, setEmail] = useState('');
  const [storeLink, setStoreLink] = useState('');
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const dismissed = sessionStorage.getItem('email-popup-dismissed');
    if (dismissed) return;

    const timer = setTimeout(() => setIsOpen(true), 8000);
    return () => clearTimeout(timer);
  }, []);

  const handleClose = () => {
    setIsOpen(false);
    sessionStorage.setItem('email-popup-dismissed', 'true');
  };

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
    setSubmitted(true);
    sessionStorage.setItem('email-popup-dismissed', 'true');
    setTimeout(() => setIsOpen(false), 4000);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[70] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-foreground/50 backdrop-blur-sm" onClick={handleClose} />
      <div className="relative w-full max-w-md animate-popup-in">
        <div className="glass-card-elevated rounded-3xl overflow-hidden">
          {/* Top gradient accent */}
          <div className="h-1.5 bg-gradient-to-r from-primary via-secondary to-pink-500" />

          <button
            onClick={handleClose}
            className="absolute top-4 right-4 w-8 h-8 rounded-full bg-muted/50 flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-muted transition-all z-10"
          >
            <X size={16} />
          </button>

          <div className="p-8 pt-10 text-center">
            {!submitted ? (
              <>
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center mx-auto mb-5">
                  <Gift className="text-primary" size={28} />
                </div>

                <h3 className="text-2xl font-bold text-foreground mb-2">
                  Get a Free Store Audit
                </h3>
                <p className="text-muted-foreground text-sm mb-6 max-w-xs mx-auto">
                  Subscribe and receive a free Shopify store audit checklist + exclusive tips to boost your sales.
                </p>

                <form onSubmit={handleSubmit} className="space-y-3">
                  <div className="relative">
                    <Mail size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground" />
                    <input
                      type="email"
                      placeholder="Enter your email address"
                      required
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
                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full py-3.5 bg-primary text-primary-foreground font-semibold rounded-xl hover:scale-[1.02] transition-transform glow-teal-sm flex items-center justify-center gap-2 text-sm disabled:opacity-60"
                  >
                    {loading ? 'Sending...' : 'Get My Free Audit'} <ArrowRight size={16} />
                  </button>
                </form>

                <p className="text-xs text-muted-foreground mt-4">
                  No spam, ever. Unsubscribe anytime.
                </p>
              </>
            ) : (
              <div className="py-4">
                <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center mx-auto mb-4">
                  <Mail className="text-primary" size={28} />
                </div>
                <h3 className="text-2xl font-bold text-foreground mb-2">You're In! 🎉</h3>
                <p className="text-muted-foreground text-sm mb-5">
                  Check your inbox for your free Shopify store audit checklist. Want faster help? Chat me on WhatsApp — always active.
                </p>
                <a
                  href="https://api.whatsapp.com/send/?phone=2347010686293&text=Hi%20Malik%2C%20I%20just%20dropped%20my%20email%20on%20your%20site%20%E2%80%94%20I%27d%20like%20help%20with%20my%20store.&type=phone_number&app_absent=0"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3.5 bg-green-500 text-background font-semibold rounded-xl hover:scale-[1.02] transition-transform flex items-center justify-center gap-2 text-sm"
                >
                  <MessageCircle size={18} /> Chat Me on WhatsApp Now
                </a>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default EmailPopup;
