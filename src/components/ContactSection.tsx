import { useState } from 'react';
import { Mail, MessageCircle, ExternalLink, Clock, Send } from 'lucide-react';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { toast } from '@/hooks/use-toast';

const ContactSection = () => {
  const ref = useScrollAnimation();
  const [form, setForm] = useState({ name: '', email: '', whatsapp: '', type: '', message: '' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const text = `New project enquiry%0A%0AName: ${encodeURIComponent(form.name)}%0AEmail: ${encodeURIComponent(form.email)}%0AWhatsApp: ${encodeURIComponent(form.whatsapp || '-')}%0AProject: ${encodeURIComponent(form.type || 'Not specified')}%0A%0A${encodeURIComponent(form.message)}`;
    window.open(`https://api.whatsapp.com/send/?phone=2347010686293&text=${text}&type=phone_number&app_absent=0`, '_blank', 'noopener,noreferrer');
    toast({ title: 'Message ready to send', description: 'WhatsApp just opened with your details — hit send and I\'ll reply shortly.' });
    setForm({ name: '', email: '', whatsapp: '', type: '', message: '' });
  };

  return (
    <section id="contact" className="py-20 md:py-28 bg-navy-light" ref={ref}>
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-16 animate-fade-up">
          <p className="text-primary text-sm font-semibold uppercase tracking-widest mb-3">Contact</p>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Let's Work Together</h2>
          <p className="text-muted-foreground">Have a project in mind? Reach out and let's build something great.</p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 max-w-5xl mx-auto">
          <form onSubmit={handleSubmit} className="animate-fade-up space-y-5">
            <input type="text" placeholder="Full Name" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="w-full px-5 py-3.5 rounded-xl bg-muted border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors" />
            <input type="email" placeholder="Email Address" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="w-full px-5 py-3.5 rounded-xl bg-muted border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors" />
            <input type="text" placeholder="WhatsApp Number" value={form.whatsapp} onChange={(e) => setForm({ ...form, whatsapp: e.target.value })} className="w-full px-5 py-3.5 rounded-xl bg-muted border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors" />
            <select value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })} className="w-full px-5 py-3.5 rounded-xl bg-muted border border-border text-foreground focus:outline-none focus:border-primary transition-colors">
              <option value="" className="bg-navy-card">Project Type</option>
              <option value="new" className="bg-navy-card">New Store Setup</option>
              <option value="redesign" className="bg-navy-card">Store Redesign</option>
              <option value="speed" className="bg-navy-card">Speed Optimization</option>
              <option value="dropshipping" className="bg-navy-card">Dropshipping</option>
              <option value="other" className="bg-navy-card">Other</option>
            </select>
            <textarea placeholder="Message" rows={4} required value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} className="w-full px-5 py-3.5 rounded-xl bg-muted border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors resize-none" />
            <button type="submit" className="w-full py-3.5 bg-primary text-primary-foreground font-semibold rounded-full hover:scale-[1.02] transition-transform glow-teal-sm flex items-center justify-center gap-2">
              <Send size={18} /> Send Message
            </button>
          </form>

          <div className="animate-fade-up space-y-5">
            <a href="mailto:oabdulmalik431@gmail.com" className="glass-card rounded-xl p-5 flex items-center gap-4 hover:border-primary/30 transition-all group">
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center"><Mail className="text-primary" size={22} /></div>
              <div><div className="text-sm text-muted-foreground">Email</div><div className="text-foreground group-hover:text-primary transition-colors">oabdulmalik431@gmail.com</div></div>
            </a>
            <a href="https://api.whatsapp.com/send/?phone=2347010686293&text&type=phone_number&app_absent=0" target="_blank" rel="noopener noreferrer" className="glass-card rounded-xl p-5 flex items-center gap-4 hover:border-primary/30 transition-all group">
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center"><MessageCircle className="text-primary" size={22} /></div>
              <div><div className="text-sm text-muted-foreground">WhatsApp</div><div className="text-foreground group-hover:text-primary transition-colors">Chat with me on WhatsApp</div></div>
            </a>
            <a href="https://fiverr.com/abdulmalik094" target="_blank" rel="noopener noreferrer" className="glass-card rounded-xl p-5 flex items-center gap-4 hover:border-primary/30 transition-all group">
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center"><ExternalLink className="text-primary" size={22} /></div>
              <div><div className="text-sm text-muted-foreground">Fiverr</div><div className="text-foreground group-hover:text-primary transition-colors">Order on Fiverr</div></div>
            </a>
            <div className="glass-card rounded-xl p-5 flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center"><Clock className="text-primary" size={22} /></div>
              <div><div className="text-sm text-muted-foreground">Response Time</div><div className="text-foreground">Typically replies within 1 hour</div></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
