import SEO from "@/components/SEO";
import { Button } from "@/components/ui/button";

const Services = () => {
  const services = [
    { name: "Engine Remap", desc: "Precision ECU tuning for optimal power & efficiency." },
    { name: "Suspension Packages", desc: "Adaptive kits that balance comfort and control." },
    { name: "Exhaust Systems", desc: "Handcrafted systems for tone and performance." },
    { name: "Interior Bespoke", desc: "Leather, Alcantara, carbon, marquetry-inspired details." },
    { name: "Forged Wheels", desc: "Lightweight styles matched to your aesthetic." },
    { name: "Detailing & Protection", desc: "Ceramic coats, PPF, and concours-level finish." },
  ];

  const servicesLd = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: 'Velovista Services',
    areaServed: 'Global',
    provider: { '@type': 'AutoRepair', name: 'Velovista' }
  };

  return (
    <>
      <SEO title="Services" description="Performance tuning and luxury customization services by Velovista." keywords={["tuning","customization","services"]} structuredData={servicesLd} />
      <main className="container mx-auto py-12" aria-labelledby="services-h1">
        <h1 id="services-h1" className="text-3xl md:text-4xl font-bold">Services</h1>
        <p className="mt-3 text-muted-foreground max-w-2xl">{/* {{service_list}} */} Explore our catalogue of performance upgrades and bespoke craftsmanship offerings.</p>
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => (
            <article key={s.name} className="rounded-lg border bg-card p-6 shadow-elegant" aria-label={s.name}>
              <h2 className="text-lg font-semibold">{s.name}</h2>
              <p className="mt-2 text-sm text-muted-foreground">{s.desc}</p>
              <Button variant="link" className="mt-4">Inquire →</Button>
            </article>
          ))}
        </div>
      </main>
    </>
  );
};

export default Services;
