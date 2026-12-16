import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Phone, Menu, X } from "lucide-react";
import { useState } from "react";
import { Logo } from "@/components/Logo";
import { contact } from "@/lib/contact";

const navLinks = [
  { href: "/commercial-epc", label: "Commercial EPCs" },
  { href: "/conversions-and-refurbs", label: "Conversions & refurbs" },
  { href: "/pricing", label: "Pricing" },
  { href: "/areas", label: "Areas" },
  { href: "/residential-epc-lymington", label: "Residential (Lymington)" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-primary border-b border-primary-foreground/10">
      <nav className="container-section" aria-label="Main">
        <div className="flex items-center justify-between gap-4 h-16 md:h-20">
          <Link to="/" aria-label="Solent EPC home" className="flex items-center flex-shrink-0">
            <Logo />
          </Link>

          {/* Desktop navigation */}
          <div className="hidden xl:flex items-center">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                to={link.href}
                className="px-2 2xl:px-3 py-2 text-sm text-primary-foreground hover:text-primary-foreground/75 transition-colors whitespace-nowrap"
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Phone and quote button */}
          <div className="hidden md:flex items-center gap-4 flex-shrink-0">
            <a
              href={contact.phoneHref}
              className="flex items-center gap-2 text-sm font-bold text-primary-foreground hover:text-primary-foreground/75 transition-colors whitespace-nowrap"
            >
              <Phone className="w-4 h-4" />
              <span>{contact.phoneDisplay}</span>
            </a>
            <Button asChild className="h-11 px-5 bg-card text-primary font-bold hover:bg-card/90 shadow-none">
              <Link to="/contact">Get a quote</Link>
            </Button>
          </div>

          <button
            className="xl:hidden p-2 text-primary-foreground"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile navigation */}
        {mobileMenuOpen && (
          <div className="xl:hidden py-4 border-t border-primary-foreground/20 animate-fade-in">
            <div className="flex flex-col gap-1">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  to={link.href}
                  className="px-4 py-3 text-sm text-primary-foreground hover:bg-primary-foreground/10 rounded-md transition-colors"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {link.label}
                </Link>
              ))}
              <div className="pt-4 px-4 flex flex-col gap-3 md:hidden">
                <a
                  href={contact.phoneHref}
                  className="flex items-center gap-2 text-sm font-bold text-primary-foreground"
                >
                  <Phone className="w-4 h-4" />
                  <span>{contact.phoneDisplay}</span>
                </a>
                <Button asChild size="lg" className="w-full bg-card text-primary font-bold hover:bg-card/90 shadow-none">
                  <Link to="/contact" onClick={() => setMobileMenuOpen(false)}>
                    Get a quote
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
