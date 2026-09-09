import { ArrowUp, Mail, MessageCircle, ExternalLink } from 'lucide-react';
import logo from '@/assets/malik-ecom-logo.jpg.asset.json';

const quickLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Portfolio', href: '#portfolio' },
  { label: 'Testimonials', href: '#testimonials' },
  { label: 'Contact', href: '#contact' },
];

const serviceLinks = [
  { label: 'Shopify Setup', href: '#services' },
  { label: 'Theme Design', href: '#services' },
  { label: 'Speed Optimization', href: '#services' },
  { label: 'Dropshipping', href: '#services' },
  { label: 'App Integration', href: '#services' },
  { label: 'CRO', href: '#services' },
];

const Footer = () => {
  return (
    <footer className="bg-muted border-t border-border pt-16 pb-8">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2.5 mb-3">
              <img src={logo.url} alt="Malik Ecom logo" className="h-12 w-12 rounded-full object-cover" />
              <span className="text-2xl font-bold text-foreground">Malik<span className="text-primary"> Ecom</span></span>
            </div>
            <p className="text-sm text-muted-foreground mb-1">Shopify Expert | Fiverr Level 2 Seller</p>
            <p className="text-sm text-muted-foreground mb-4">Helping brands build powerful e-commerce stores that convert.</p>
            <div className="flex gap-3">
              <a href="https://fiverr.com/abdulmalik094" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full glass-card flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary/30 transition-all"><ExternalLink size={18} /></a>
              <a href="https://api.whatsapp.com/send/?phone=2347010686293&text&type=phone_number&app_absent=0" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full glass-card flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary/30 transition-all"><MessageCircle size={18} /></a>
              <a href="mailto:oabdulmalik431@gmail.com" className="w-10 h-10 rounded-full glass-card flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary/30 transition-all"><Mail size={18} /></a>
            </div>
          </div>

          <div>
            <h4 className="font-semibold text-foreground mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.label}><a href={link.href} className="text-sm text-muted-foreground hover:text-primary transition-colors">{link.label}</a></li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-foreground mb-4">Services</h4>
            <ul className="space-y-2">
              {serviceLinks.map((link) => (
                <li key={link.label}><a href={link.href} className="text-sm text-muted-foreground hover:text-primary transition-colors">{link.label}</a></li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-foreground mb-4">Get In Touch</h4>
            <a href="mailto:oabdulmalik431@gmail.com" className="text-sm text-muted-foreground hover:text-primary transition-colors block mb-2">oabdulmalik431@gmail.com</a>
            <p className="text-sm text-muted-foreground mb-4">Lagos, Nigeria</p>
            <a href="https://fiverr.com/abdulmalik094" target="_blank" rel="noopener noreferrer" className="inline-flex px-6 py-2.5 bg-primary text-primary-foreground text-sm font-semibold rounded-full hover:scale-105 transition-transform glow-teal-sm">
              Hire Me on Fiverr
            </a>
          </div>
        </div>

        <div className="border-t border-border pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-muted-foreground">© 2025 Malik. All rights reserved.</p>
          <p className="text-sm text-muted-foreground">Built with passion for e-commerce</p>
        </div>
      </div>

      <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="fixed bottom-6 right-6 w-12 h-12 rounded-full bg-primary text-primary-foreground flex items-center justify-center shadow-lg hover:scale-110 transition-transform z-40 glow-teal-sm">
        <ArrowUp size={20} />
      </button>

      <a href="https://api.whatsapp.com/send/?phone=2347010686293&text&type=phone_number&app_absent=0" target="_blank" rel="noopener noreferrer" className="fixed bottom-6 left-6 w-14 h-14 rounded-full bg-green-500 text-foreground flex items-center justify-center shadow-lg hover:scale-110 transition-transform z-40">
        <MessageCircle size={24} />
      </a>
    </footer>
  );
};

export default Footer;
