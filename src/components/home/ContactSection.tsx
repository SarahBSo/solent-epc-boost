import { Phone, Mail, Clock, MapPin, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { contact } from "@/lib/contact";

export function ContactSection() {
  return (
    <section id="book" className="section-padding bg-muted">
      <div className="container-section">
        <div className="grid lg:grid-cols-2 gap-12">
          {/* Ways to get a quote */}
          <div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-heading font-bold text-accent mb-4">
              Get a quote
            </h2>
            <p className="text-muted-foreground mb-4">
              Call, WhatsApp or email us with the building's address, what it's used for and its rough size. We'll come back with a fixed quote, usually the same working day.
            </p>
            <p className="text-muted-foreground mb-8">
              Floor plans or photos help if you have them.
            </p>
            <div className="flex flex-col sm:flex-row sm:flex-wrap gap-3">
              <Button asChild size="lg">
                <a href={contact.phoneHref}>
                  <Phone className="w-4 h-4" />
                  Call {contact.phoneDisplay}
                </a>
              </Button>
              <Button asChild size="lg" variant="outline">
                <a href={contact.whatsappHref} target="_blank" rel="noopener noreferrer">
                  <MessageCircle className="w-4 h-4" />
                  WhatsApp us
                </a>
              </Button>
              <Button asChild size="lg" variant="outline">
                <a href={contact.emailHref}>
                  <Mail className="w-4 h-4" />
                  Email us
                </a>
              </Button>
            </div>
          </div>

          {/* Contact Info */}
          <div className="lg:pl-8">
            <h3 className="font-heading font-semibold text-xl text-accent mb-6">
              Get in touch
            </h3>
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <Phone className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="font-medium text-accent">Call us</p>
                  <p className="text-muted-foreground">Call or WhatsApp</p>
                  <a href={contact.phoneHref} className="text-primary font-bold hover:underline">
                    {contact.phoneDisplay}
                  </a>
                  <a
                    href={contact.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="ml-4 inline-flex items-center gap-1 text-primary font-bold hover:underline"
                  >
                    <MessageCircle className="w-4 h-4" />
                    WhatsApp
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <Mail className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="font-medium text-accent">Email us</p>
                  <p className="text-muted-foreground">We usually reply the same working day</p>
                  <a href={contact.emailHref} className="text-primary font-bold hover:underline">
                    {contact.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <Clock className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="font-medium text-accent">Working hours</p>
                  <p className="text-muted-foreground">{contact.hours}</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="font-medium text-accent">Location</p>
                  <p className="text-muted-foreground">{contact.location}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
