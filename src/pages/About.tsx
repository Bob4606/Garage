import SEO from "@/components/SEO";

const About = () => {
  return (
    <>
      <SEO title="About Velovista" description="Our heritage of craftsmanship, innovation, and performance at Velovista." keywords={["about","heritage","craftsmanship"]} />
      <article className="container mx-auto py-12" aria-labelledby="about-h1">
        {/* H1 must be unique per page */}
        <h1 id="about-h1" className="text-3xl md:text-4xl font-bold">About Velovista</h1>
        <p className="mt-4 text-muted-foreground max-w-3xl">Born from a passion for grand touring excellence, Velovista blends artisan craftsmanship with cutting-edge engineering to deliver bespoke vehicles that turn every journey into an occasion.</p>
        <section className="mt-10 grid gap-8 md:grid-cols-3" aria-label="Heritage, Innovation, Experience">
          <div>
            <h2 className="text-xl font-semibold">Heritage</h2>
            <p className="mt-2 text-sm text-muted-foreground">A legacy of precision and artistry guides every custom commission.</p>
          </div>
          <div>
            <h2 className="text-xl font-semibold">Innovation</h2>
            <p className="mt-2 text-sm text-muted-foreground">Advanced materials, data-driven tuning, and sustainable methods.</p>
          </div>
          <div>
            <h2 className="text-xl font-semibold">Experiences</h2>
            <p className="mt-2 text-sm text-muted-foreground">Private tours, VIP sign-offs, and immersive delivery ceremonies.</p>
          </div>
        </section>
      </article>
    </>
  );
};

export default About;
