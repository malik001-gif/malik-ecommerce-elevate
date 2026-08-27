import { useScrollAnimation } from '@/hooks/useScrollAnimation';

const platforms = [
  { emoji: '🛍️', name: 'Shopify', cat: 'E-commerce' },
  { emoji: '🪵', name: 'WooCommerce', cat: 'E-commerce' },
  { emoji: '🎨', name: 'Wix', cat: 'Website Builder' },
  { emoji: '⬛', name: 'Squarespace', cat: 'Website Builder' },
  { emoji: '🌐', name: 'Hostinger', cat: 'Hosting' },
  { emoji: '💌', name: 'Klaviyo', cat: 'Email Marketing' },
  { emoji: '🐵', name: 'Mailchimp', cat: 'Email Marketing' },
  { emoji: '🔍', name: 'Google Ads', cat: 'Advertising' },
  { emoji: '📘', name: 'Facebook', cat: 'Social Ads' },
  { emoji: '📸', name: 'Instagram', cat: 'Social Ads' },
  { emoji: '🎵', name: 'TikTok', cat: 'Social Ads' },
  { emoji: '📌', name: 'Pinterest', cat: 'Social Ads' },
];

const PlatformsSection = () => {
  const ref = useScrollAnimation();

  return (
    <section id="platforms" className="py-20 md:py-28" ref={ref}>
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-14 animate-fade-up">
          <p className="text-primary text-sm font-semibold uppercase tracking-widest mb-3">Platforms</p>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Platforms I Work With</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Experienced across the tools that power modern e-commerce — from store builders to marketing automation and paid media.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {platforms.map((p) => (
            <div
              key={p.name}
              className="animate-fade-up glass-card rounded-2xl p-5 text-center hover:border-primary/30 hover:-translate-y-1 transition-all"
            >
              <div className="text-3xl mb-2">{p.emoji}</div>
              <div className="font-semibold text-foreground text-sm">{p.name}</div>
              <div className="text-xs text-muted-foreground mt-1">{p.cat}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PlatformsSection;
