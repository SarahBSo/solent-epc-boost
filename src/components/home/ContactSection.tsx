import { Phone, Mail, Clock, MapPin, MessageCircle } from "lucide-react";
import { useEffect } from "react";
import { contact } from "@/lib/contact";

export function ContactSection() {
  useEffect(() => {
    const script = document.createElement("script");
    script.src = "https://www.propsys.uk/js/form_embed.js";
    script.async = true;
    document.body.appendChild(script);

    return () => {
      document.body.removeChild(script);
    };
  }, []);

  return (
    <section id="book" className="section-padding bg-muted">
      <div className="container-section">
        <div className="grid lg:grid-cols-2 gap-12">
          {/* Form */}
          <div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-heading font-bold text-accent mb-4">
              Get a quote
            </h2>
            <p className="text-muted-foreground mb-8">
              Tell us about the building and what you need. We'll come back with a fixed quote, usually the same working day.
            </p>
            <div className="bg-card rounded-xl shadow-card overflow-hidden">
              <iframe
                src="https://www.propsys.uk/widget/form/c2pJWs3JiNu2v1o1S7b6"
                style={{ width: "100%", height: "930px", border: "none", borderRadius: "3px" }}
                id="inline-c2pJWs3JiNu2v1o1S7b6"
                data-layout='{"id":"INLINE"}'
                data-trigger-type="alwaysShow"
                data-trigger-value=""
                data-activation-type="alwaysActivated"
                data-activation-value=""
                data-deactivation-type="neverDeactivate"
                data-deactivation-value=""
                data-form-name="SCEPC 01 Website Contact Us"
                data-height="930"
                data-layout-iframe-id="inline-c2pJWs3JiNu2v1o1S7b6"
                data-form-id="c2pJWs3JiNu2v1o1S7b6"
                title="SCEPC 01 Website Contact Us"
              />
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

            {/* Trust badges */}
            <div className="mt-10 pt-8 border-t border-border">
              <p className="text-sm text-muted-foreground mb-4">Trusted & Accredited</p>
              <div className="flex flex-wrap gap-4">
                <div className="bg-card rounded-lg px-4 py-3 shadow-sm">
                  <span className="text-sm font-medium text-accent">Accredited DEA</span>
                </div>
                <div className="bg-card rounded-lg px-4 py-3 shadow-sm">
                  <span className="text-sm font-medium text-accent">Fully Insured</span>
                </div>
                <div className="bg-card rounded-lg px-4 py-3 shadow-sm">
                  <span className="text-sm font-medium text-accent">DBS Checked</span>
                </div>
                <div className="bg-card rounded-lg px-4 py-3 shadow-sm">
                  <span className="text-sm font-medium text-accent">Official EPC Register</span>
                </div>
                <div className="bg-card rounded-lg px-4 py-3 shadow-sm">
                  <span className="text-sm font-medium text-accent">ABBE Level 3 Certificate</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
