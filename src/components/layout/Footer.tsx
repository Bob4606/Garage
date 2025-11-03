const Footer = () => {
  const year = new Date().getFullYear();
  return (
    <footer className="mt-16 border-t" role="contentinfo">
      {/* FOOTER: links/contact */}
      <div className="container mx-auto grid gap-8 py-10 md:grid-cols-4">
        <section aria-labelledby="footer-brand">
          <h2 id="footer-brand" className="text-lg font-semibold">Velovista</h2>
          <p className="text-sm text-muted-foreground mt-2">Luxury customization & performance tuning. Crafted with precision, delivered with passion.</p>
        </section>
        <nav aria-labelledby="footer-quick-links">
          <h2 id="footer-quick-links" className="text-lg font-semibold">Quick Links</h2>
          <ul className="mt-3 space-y-2">
            <li><a className="hover:text-primary" href="/services">Services</a></li>
            <li><a className="hover:text-primary" href="/gallery">Gallery</a></li>
            <li><a className="hover:text-primary" href="/configurator">Configurator</a></li>
            <li><a className="hover:text-primary" href="/booking">Booking</a></li>
          </ul>
        </nav>
        <section aria-labelledby="footer-contact">
          <h2 id="footer-contact" className="text-lg font-semibold">Contact</h2>
          <ul className="mt-3 space-y-2 text-sm">
            <li><a className="hover:text-primary" href="mailto:hello@velovista.com">hello@velovista.com</a></li>
            <li><a className="hover:text-primary" href="tel:+123456789">+1 (234) 567-89</a></li>
            <li><span className="text-muted-foreground">Mon–Sat, 9:00–18:00</span></li>
          </ul>
        </section>
        <section aria-labelledby="footer-social">
          <h2 id="footer-social" className="text-lg font-semibold">Follow</h2>
          <div className="mt-3 flex gap-3">
            <a className="hover:text-primary" aria-label="Instagram" href="#">IG</a>
            <a className="hover:text-primary" aria-label="X" href="#">X</a>
            <a className="hover:text-primary" aria-label="YouTube" href="#">YT</a>
          </div>
        </section>
      </div>
      <div className="border-t py-6 text-center text-xs text-muted-foreground">© {year} Velovista — All rights reserved.</div>
    </footer>
  );
};

export default Footer;
