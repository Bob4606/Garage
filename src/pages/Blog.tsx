import SEO from "@/components/SEO";

const Blog = () => {
  const posts = [
    { title: "The Art of Bespoke Interiors", excerpt: "Hand-picked leathers and marquetry-inspired patterns.", date: "2025-01-10" },
    { title: "Data-Driven Performance Tuning", excerpt: "Dyno-tested maps for confidence and thrill.", date: "2025-02-18" },
    { title: "Sustainable Performance", excerpt: "Hybrid and EV-ready upgrades shaping the future.", date: "2025-03-02" },
  ];

  const blogLd = {
    '@context': 'https://schema.org',
    '@type': 'Blog',
    name: 'Velovista Insights',
  };

  return (
    <>
      <SEO title="Blog & Insights" description="Craftsmanship stories, innovation, tuning tips, and events from Velovista." structuredData={blogLd} keywords={["blog","insights","stories"]} />
      <main className="container mx-auto py-12" aria-labelledby="blog-h1">
        <h1 id="blog-h1" className="text-3xl md:text-4xl font-bold">Blog & Insights</h1>
        <section className="mt-8 grid gap-6 md:grid-cols-3" aria-label="Articles">
          {posts.map(p => (
            <article key={p.title} className="rounded-lg border bg-card p-6 shadow-elegant" itemScope itemType="https://schema.org/Article">
              <h2 className="text-lg font-semibold" itemProp="headline">{p.title}</h2>
              <p className="mt-2 text-sm text-muted-foreground" itemProp="description">{p.excerpt}</p>
              <time className="mt-3 block text-xs text-muted-foreground" dateTime={p.date} itemProp="datePublished">{new Date(p.date).toDateString()}</time>
            </article>
          ))}
        </section>
      </main>
    </>
  );
};

export default Blog;
