import SEO from "@/components/SEO";
import carSide from "@/assets/car-side-velovista.jpg";

const Gallery = () => {
  const images = [carSide, carSide, carSide, carSide, carSide, carSide];
  return (
    <>
      <SEO title="Gallery" description="Explore luxury finishes, interiors, and performance builds by Velovista." keywords={["gallery","luxury","custom cars"]} />
      <main className="container mx-auto py-12" aria-labelledby="gallery-h1">
        <h1 id="gallery-h1" className="text-3xl md:text-4xl font-bold">Gallery</h1>
        <p className="mt-3 text-muted-foreground">{/* {{gallery_images}} */} A curated showcase of craftsmanship and performance.</p>
        <section className="mt-8 grid gap-4 sm:grid-cols-2 md:grid-cols-3">
          {images.map((src, i) => (
            <figure key={i} className="overflow-hidden rounded-lg border bg-card">
              <img src={src} loading="lazy" alt={`Velovista build ${i+1}`} className="w-full h-56 object-cover hover:scale-105 transition-transform duration-500" />
              <figcaption className="sr-only">Velovista custom build</figcaption>
            </figure>
          ))}
        </section>
      </main>
    </>
  );
};

export default Gallery;
