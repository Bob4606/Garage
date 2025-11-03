import heroImage from "@/assets/hero-velovista.jpg";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const Hero = () => {
  return (
    <section className="relative overflow-hidden" aria-label="Hero">
      {/* Background image with overlay */}
      <img src={heroImage} alt="Velovista luxury showroom hero" className="w-full h-[60vh] md:h-[80vh] object-cover" loading="eager" />
      <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-background/30 to-background/60" aria-hidden />

      {/* Signature glow follows cursor via CSS vars set in parent page */}
      <div className="pointer-events-none absolute -inset-32 opacity-40 mix-blend-screen" style={{ background: "radial-gradient(600px circle at var(--glow-x,50%) var(--glow-y,50%), hsl(var(--primary)/0.35), transparent 60%)" }} />

      <div className="absolute inset-0 container mx-auto flex items-center">
        <div className="max-w-2xl">
          <h1 className="text-4xl md:text-6xl font-bold leading-tight">Craft Your Drive. Elevate Performance.</h1>
          <p className="mt-4 text-lg md:text-xl text-muted-foreground">Bespoke customization and precision tuning, inspired by grand touring luxury and engineered for thrill.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild variant="hero" size="lg" aria-label="Start building your car">
              <Link to="/configurator">Build Your Car</Link>
            </Button>
            <Button asChild variant="outline" size="lg" aria-label="Explore services">
              <Link to="/services">Explore Services</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
