import { useScrollAnimation } from '@/hooks/useScrollAnimation';

const posts = [
  { title: '5 Shopify Mistakes New Store Owners Make (And How to Avoid Them)', cat: 'Tips', time: '5 min read', gradient: 'from-teal to-emerald-400', excerpt: 'Avoid the most common pitfalls that cost new store owners time and money.' },
  { title: 'How to Boost Your Shopify Store Speed in 2024', cat: 'Optimization', time: '4 min read', gradient: 'from-indigo to-sky-400', excerpt: 'Proven strategies to dramatically improve your store loading speed.' },
  { title: 'The Ultimate Shopify Theme Checklist Before You Launch', cat: 'Setup', time: '6 min read', gradient: 'from-pink-500 to-orange-400', excerpt: 'Make sure your theme is launch-ready with this comprehensive checklist.' },
];

const BlogSection = () => {
  const ref = useScrollAnimation();

  return (
    <section id="blog" className="py-20 md:py-28 bg-navy-light" ref={ref}>
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-16 animate-fade-up">
          <p className="text-primary text-sm font-semibold uppercase tracking-widest mb-3">Blog</p>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Shopify Tips & Insights</h2>
          <p className="text-muted-foreground">Free knowledge to help you grow your e-commerce business</p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {posts.map((post) => (
            <div key={post.title} className="animate-fade-up glass-card rounded-2xl overflow-hidden group hover:border-primary/30 transition-all duration-300 hover:-translate-y-1">
              <div className={`h-40 bg-gradient-to-br ${post.gradient}`} />
              <div className="p-6">
                <div className="flex items-center gap-3 mb-3">
                  <span className="px-3 py-1 bg-secondary/20 text-secondary text-xs font-semibold rounded-full">{post.cat}</span>
                  <span className="text-xs text-muted-foreground">{post.time}</span>
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-2 line-clamp-2">{post.title}</h3>
                <p className="text-muted-foreground text-sm mb-4">{post.excerpt}</p>
                <a href="#" className="text-primary text-sm font-medium hover:underline">Read More →</a>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-10">
          <a href="#" className="inline-flex px-8 py-3 border-2 border-primary text-primary font-semibold rounded-full hover:bg-primary/10 transition-all">View All Posts</a>
        </div>
      </div>
    </section>
  );
};

export default BlogSection;
