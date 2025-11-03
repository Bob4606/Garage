import { Link, NavLink } from "react-router-dom";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/hooks/useAuth";
import { User, LogOut } from "lucide-react";

const navItems = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/services", label: "Services" },
  { to: "/inventory", label: "Inventory" },
  { to: "/gallery", label: "Gallery" },
  { to: "/contact", label: "Contact" },
];

const Header = () => {
  const [open, setOpen] = useState(false);
  const { user, signOut } = useAuth();

  return (
    <header className="sticky top-0 z-50 bg-background/80 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-b">
      {/* HEADER: logo/nav */}
      <nav aria-label="Main" className="container mx-auto flex items-center justify-between py-4">
        <Link to="/" className="inline-flex items-center gap-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-md" aria-label="Velovista home">
          <span className="text-xl font-semibold tracking-wide">Velovista</span>
          <span className="text-xs px-2 py-0.5 rounded-full border border-border">Showroom</span>
        </Link>

        <button
          aria-label="Toggle menu"
          aria-expanded={open}
          aria-controls="primary-navigation"
          className="md:hidden inline-flex items-center justify-center h-10 w-10 rounded-md border border-border"
          onClick={() => setOpen(v => !v)}
        >
          <span className="sr-only">Open menu</span>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden>
            <path d="M4 6h16M4 12h16M4 18h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          </svg>
        </button>

        <ul id="primary-navigation" className="hidden md:flex items-center gap-6">
          {navItems.map((item) => (
            <li key={item.to}>
              <NavLink
                to={item.to}
                className={({ isActive }) => `text-sm transition-colors hover:text-primary ${isActive ? "text-primary" : "text-foreground"}`}
              >
                {item.label}
              </NavLink>
            </li>
          ))}
          <li>
            <Button asChild variant="hero" size="sm" aria-label="Start your build">
              <Link to="/configurator">Build Your Car</Link>
            </Button>
          </li>
          {user ? (
            <>
              <li>
                <Button asChild variant="outline" size="sm">
                  <Link to="/dashboard">
                    <User className="w-4 h-4 mr-1" />
                    Dashboard
                  </Link>
                </Button>
              </li>
              <li>
                <Button variant="ghost" size="sm" onClick={async () => {
                  await signOut();
                  window.location.href = "/";
                }}>
                  <LogOut className="w-4 h-4" />
                </Button>
              </li>
            </>
          ) : (
            <li>
              <Button asChild variant="outline" size="sm">
                <Link to="/auth">Sign In</Link>
              </Button>
            </li>
          )}
        </ul>
      </nav>

      {/* Mobile drawer */}
      {open && (
        <div className="md:hidden border-t border-border">
          <ul className="container mx-auto py-4 grid gap-3" role="list">
            {navItems.map((item) => (
              <li key={item.to}>
                <NavLink onClick={() => setOpen(false)} to={item.to} className={({ isActive }) => `block py-2 ${isActive ? "text-primary" : "text-foreground"}`}>
                  {item.label}
                </NavLink>
              </li>
            ))}
            <li>
              <Button asChild variant="hero" className="w-full" aria-label="Start your build">
                <Link to="/configurator">Build Your Car</Link>
              </Button>
            </li>
            {user ? (
              <>
                <li>
                  <Button asChild variant="outline" className="w-full">
                    <Link to="/dashboard">
                      <User className="w-4 h-4 mr-2" />
                      Dashboard
                    </Link>
                  </Button>
                </li>
                <li>
                  <Button variant="outline" className="w-full" onClick={async () => {
                    await signOut();
                    setOpen(false);
                    window.location.href = "/";
                  }}>
                    <LogOut className="w-4 h-4 mr-2" />
                    Sign Out
                  </Button>
                </li>
              </>
            ) : (
              <li>
                <Button asChild variant="outline" className="w-full">
                  <Link to="/auth">Sign In</Link>
                </Button>
              </li>
            )}
          </ul>
        </div>
      )}
    </header>
  );
};

export default Header;
