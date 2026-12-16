import { Link, NavLink } from "react-router-dom";
import { Phone, Menu, X } from "lucide-react";
import { useState } from "react";
import { Logo } from "@/components/Logo";
import { contact } from "@/lib/contact";
import { cn } from "@/lib/utils";

const mainLinks = [
  { href: "/commercial-epc", label: "Commercial EPCs" },
  { href: "/conversions-and-refurbs", label: "Building projects" },
  { href: "/pricing", label: "Pricing" },
  { href: "/areas", label: "Areas" },
  { href: "/about", label: "About" },
];

// The mobile menu lists every page; the desktop bar keeps to the main five.
const mobileLinks = [
  ...mainLinks,
  { href: "/residential-epc-lymington", label: "Residential EPCs (Lymington)" },
  { href: "/contact", label: "Contact" },
];

const quoteButtonClass =
  "inline-flex items-center justify-center h-10 px-4 sm:px-5 rounded-[8px] bg-secondary text-primary text-sm font-bold whitespace-nowrap transition-colors hover:bg-secondary-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-foreground";

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-primary shadow-[0_1px_0_rgba(255,255,255,0.06)]">
      <nav className="container-section" aria-label="Main">
        <div className="flex items-center justify-between gap-3 h-16 min-[1100px]:h-[72px]">
          <Link to="/" aria-label="Solent EPC home" className="flex items-center flex-shrink-0">
            <Logo />
          </Link>

          {/* Desktop navigation */}
          <div className="hidden min-[1100px]:flex flex-1 items-center justify-center gap-5">
            {mainLinks.map((link) => (
              <NavLink
                key={link.href}
                to={link.href}
                className={({ isActive }) =>
                  cn(
                    "relative text-[15px] leading-5 font-medium whitespace-nowrap transition-colors hover:text-primary-foreground",
                    isActive
                      ? "text-primary-foreground after:absolute after:inset-x-0 after:-bottom-1.5 after:h-0.5 after:bg-secondary"
                      : "text-primary-foreground/85",
                  )
                }
              >
                {link.label}
              </NavLink>
            ))}
          </div>

          {/* Phone, quote button and menu icon */}
          <div className="flex items-center gap-2 sm:gap-4 min-[1100px]:gap-5 flex-shrink-0">
            <a
              href={contact.phoneHref}
              className="hidden min-[1100px]:flex items-center gap-2 text-sm font-medium text-primary-foreground/85 hover:text-primary-foreground transition-colors whitespace-nowrap"
            >
              <Phone className="w-4 h-4" />
              <span>{contact.phoneDisplay}</span>
            </a>
            <Link to="/contact" className={quoteButtonClass} onClick={() => setMobileMenuOpen(false)}>
              Get a quote
            </Link>
            <button
              className="min-[1100px]:hidden p-2 -mr-2 text-primary-foreground"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle menu"
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile navigation */}
        {mobileMenuOpen && (
          <div className="min-[1100px]:hidden py-4 border-t border-primary-foreground/20 animate-fade-in">
            <div className="flex flex-col">
              {mobileLinks.map((link) => (
                <NavLink
                  key={link.href}
                  to={link.href}
                  className={({ isActive }) =>
                    cn(
                      "p-3 text-base font-medium rounded-md transition-colors hover:bg-primary-foreground/10 hover:text-primary-foreground",
                      isActive ? "text-primary-foreground" : "text-primary-foreground/85",
                    )
                  }
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {link.label}
                </NavLink>
              ))}
              <div className="pt-4 px-3 flex flex-col gap-4">
                <a
                  href={contact.phoneHref}
                  className="flex items-center gap-2 text-sm font-medium text-primary-foreground/85"
                >
                  <Phone className="w-4 h-4" />
                  <span>{contact.phoneDisplay}</span>
                </a>
                <Link to="/contact" className={cn(quoteButtonClass, "w-full")} onClick={() => setMobileMenuOpen(false)}>
                  Get a quote
                </Link>
              </div>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
