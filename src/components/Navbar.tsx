import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import logo from '@/assets/malik-ecom-logo.jpg.asset.json';

const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'Results', href: '#results' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Portfolio', href: '#portfolio' },
  { label: 'Reviews', href: '#testimonials' },
  { label: 'UGC Videos', href: '#ugc' },
  { label: 'Resources', href: '#resources' },
  { label: 'Contact', href: '#contact' },
];


const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (href: string) => {
    setMobileOpen(false);
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-navy-deep/95 backdrop-blur-md border-b border-border' : 'bg-transparent'}`}>
        <div className="container mx-auto px-4 md:px-6 flex items-center justify-between h-16 md:h-20">
          <a href="#home" className="flex items-center gap-2.5">
            <img src={logo.url} alt="Malik Ecom logo" className="h-10 w-10 md:h-12 md:w-12 rounded-full object-cover" />
            <span className="text-xl md:text-2xl font-bold text-foreground leading-none">Malik<span className="text-primary"> Ecom</span></span>
          </a>

          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <button key={link.label} onClick={() => handleNavClick(link.href)} className="text-sm text-muted-foreground hover:text-primary transition-colors relative after:content-[''] after:absolute after:bottom-[-4px] after:left-0 after:w-full after:h-[2px] after:bg-primary after:scale-x-0 after:origin-right after:transition-transform after:duration-300 hover:after:scale-x-100 hover:after:origin-left">
                {link.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-4">
            <a href="#contact" className="hidden lg:inline-flex items-center px-6 py-2.5 bg-primary text-primary-foreground font-semibold rounded-full text-sm hover:scale-105 transition-transform glow-teal-sm">
              Hire Me
            </a>
            <button onClick={() => setMobileOpen(true)} className="lg:hidden text-foreground">
              <Menu size={24} />
            </button>
          </div>
        </div>
      </nav>

      {mobileOpen && (
        <div className="fixed inset-0 z-[60] bg-navy-deep flex flex-col items-center justify-center gap-8 animate-in fade-in duration-200">
          <button onClick={() => setMobileOpen(false)} className="absolute top-5 right-5 text-foreground"><X size={28} /></button>
          {navLinks.map((link) => (
            <button key={link.label} onClick={() => handleNavClick(link.href)} className="text-2xl font-semibold text-foreground hover:text-primary transition-colors">
              {link.label}
            </button>
          ))}
          <a href="#contact" onClick={() => setMobileOpen(false)} className="mt-4 px-8 py-3 bg-primary text-primary-foreground font-semibold rounded-full hover:scale-105 transition-transform">
            Hire Me
          </a>
        </div>
      )}
    </>
  );
};

export default Navbar;
