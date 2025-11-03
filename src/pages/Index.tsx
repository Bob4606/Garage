import SEO from "@/components/SEO";
import Hero from "@/components/Hero";
import SignatureGlow from "@/components/SignatureGlow";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const Index = () => {
  const orgLd = {
    '@context': 'https://schema.org',
    '@type': 'AutoRepair',
    name: 'Velovista',
    url: typeof window !== 'undefined' ? window.location.origin : 'https://velovista.app',
    description: 'Luxury car customization and performance tuning showroom.',
  };

  return (
    <>
      <SEO
        title="Velovista Luxury Car Customization & Tuning"
        description="Luxury showroom for bespoke car customization, performance tuning, and immersive experiences. Build your own today."
        keywords={["car customization","performance tuning","luxury showroom","Velovista"]}
        structuredData={orgLd}
      />

      <SignatureGlow>
        <Hero />
      </SignatureGlow>

      <main className="container mx-auto">
        {/* SERVICES PREVIEW */}
        <section className="py-16" aria-labelledby="services-heading">
          <h2 id="services-heading" className="text-2xl md:text-3xl font-semibold">Signature Services</h2>
          <p className="mt-2 text-muted-foreground max-w-2xl">Engine remaps, suspension packages, luxury interiors, forged wheels, detailing, and more.</p>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[
              {title:'Performance Remap',desc:'Unleash power and torque with precision ECU tuning.'},
              {title:'Suspension & Handling',desc:'Adaptive kits for sharper dynamics and comfort.'},
              {title:'Bespoke Interiors',desc:'Hand-stitched leather, exotic trims, and tech.'}
            ].map((s) => (
              <article key={s.title} className="rounded-lg border bg-card p-6 shadow-elegant" aria-label={s.title}>
                <h3 className="text-lg font-medium">{s.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{s.desc}</p>
                <Button asChild variant="link" className="mt-4" aria-label={`Learn about ${s.title}`}>
                  <Link to="/services">Learn more →</Link>
                </Button>
              </article>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section className="py-16 border-t" aria-label="Configurator CTA">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            <div>
              <h2 className="text-2xl md:text-3xl font-semibold">Build Your Velovista</h2>
              <p className="mt-2 text-muted-foreground">Choose materials, finishes, and performance packages with a live preview.</p>
            </div>
            <Button asChild variant="hero" size="lg" aria-label="Open configurator">
              <Link to="/configurator">Start Configurator</Link>
            </Button>
          </div>
        </section>
      </main>
    </>
  );
};

export default Index;
