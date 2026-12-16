import { Link } from "react-router-dom";
import { Phone, Mail, MapPin, MessageCircle } from "lucide-react";
import { Logo } from "@/components/Logo";
import { contact } from "@/lib/contact";

const services = [
  { label: "Commercial EPCs", href: "/commercial-epc" },
  { label: "Conversions & refurbs", href: "/conversions-and-refurbs" },
  { label: "Residential EPCs (Lymington)", href: "/residential-epc-lymington" },
  { label: "Pricing", href: "/pricing" },
  { label: "Contact", href: "/contact" },
];

const areas = [
  { label: "Lymington", href: "/epc/lymington" },
  { label: "New Milton", href: "/epc/new-milton" },
  { label: "Ringwood", href: "/epc/ringwood" },
  { label: "Christchurch", href: "/epc/christchurch" },
  { label: "Southampton", href: "/epc/southampton" },
  { label: "View all areas", href: "/areas" },
];

const linkClass = "text-sm text-primary-foreground/80 hover:text-primary-foreground transition-colors";
const contactClass = "flex items-center gap-2 text-sm text-primary-foreground/90 hover:text-primary-foreground transition-colors";

export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container-section py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          <div>
            <Link to="/" aria-label="Solent EPC home" className="inline-flex mb-4">
              <Logo />
            </Link>
            <p className="text-primary-foreground/80 text-sm mb-4">
              Commercial EPCs across the New Forest, from the fire safety team at Solent Check.
            </p>
            <div className="space-y-2">
              <a href={contact.phoneHref} className={contactClass}>
                <Phone className="w-4 h-4" />
                <span>{contact.phoneDisplay}</span>
              </a>
              <a href={contact.whatsappHref} target="_blank" rel="noopener noreferrer" className={contactClass}>
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp</span>
              </a>
              <a href={contact.emailHref} className={contactClass}>
                <Mail className="w-4 h-4" />
                <span>{contact.email}</span>
              </a>
              <div className="flex items-center gap-2 text-sm text-primary-foreground/90">
                <MapPin className="w-4 h-4" />
                <span>{contact.locationShort}</span>
              </div>
            </div>
          </div>

          <div>
            <h2 className="font-heading font-bold text-base text-primary-foreground mb-4">Services</h2>
            <ul className="space-y-2">
              {services.map((link) => (
                <li key={link.label}>
                  <Link to={link.href} className={linkClass}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="font-heading font-bold text-base text-primary-foreground mb-4">Areas</h2>
            <ul className="space-y-2">
              {areas.map((link) => (
                <li key={link.label}>
                  <Link to={link.href} className={linkClass}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="font-heading font-bold text-base text-primary-foreground mb-4">Fire safety</h2>
            <div className="border-l-4 border-fire pl-4">
              <p className="text-sm text-primary-foreground/80 mb-3">
                Need a fire risk assessment? Solent Check is our fire safety side.
              </p>
              <a
                href={contact.solentCheckUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-bold text-primary-foreground underline underline-offset-4 hover:text-primary-foreground/80 transition-colors"
              >
                www.solentcheck.co.uk
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-primary-foreground/20 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-primary-foreground/70">© Solent EPC 2026. A Solent Check service.</p>
          <div className="flex items-center gap-4">
            <Link to="/privacy-policy" className={linkClass}>
              Privacy policy
            </Link>
            <Link to="/cookie-policy" className={linkClass}>
              Cookie policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
