import { Mail, Phone, MapPin, Clock, Navigation } from 'lucide-react';
import { siteContent } from '../content/siteContent';
import { getMapsUrl } from '../utils/maps';

export function ContactSection() {
  const mapsUrl = getMapsUrl(siteContent.contact.address);

  return (
    <section id="contact" className="py-20 md:py-28 bg-muted/20">
      <div className="container">
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
            Get in Touch
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            We're here to answer your questions and help you begin your wellness journey
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="bg-card rounded-xl p-8 md:p-12 shadow-soft border">
            <div className="grid md:grid-cols-2 gap-8">
              {/* Contact Information */}
              <div className="space-y-6">
                <div>
                  <h3 className="text-xl font-semibold mb-6">Contact Information</h3>
                  <div className="space-y-4">
                    <a 
                      href={`mailto:${siteContent.contact.email}`}
                      className="flex items-start gap-3 text-muted-foreground hover:text-foreground transition-colors group"
                    >
                      <div className="p-2 rounded-lg bg-primary/10 group-hover:bg-primary/20 transition-colors">
                        <Mail className="h-5 w-5 text-primary" />
                      </div>
                      <div>
                        <p className="text-sm font-medium text-foreground mb-1">Email</p>
                        <p className="text-sm break-all">{siteContent.contact.email}</p>
                      </div>
                    </a>

                    <a 
                      href={`tel:${siteContent.contact.phone}`}
                      className="flex items-start gap-3 text-muted-foreground hover:text-foreground transition-colors group"
                    >
                      <div className="p-2 rounded-lg bg-primary/10 group-hover:bg-primary/20 transition-colors">
                        <Phone className="h-5 w-5 text-primary" />
                      </div>
                      <div>
                        <p className="text-sm font-medium text-foreground mb-1">Phone</p>
                        <p className="text-sm">{siteContent.contact.phone}</p>
                      </div>
                    </a>

                    <div className="flex items-start gap-3 text-muted-foreground">
                      <div className="p-2 rounded-lg bg-primary/10">
                        <MapPin className="h-5 w-5 text-primary" />
                      </div>
                      <div className="flex-1">
                        <p className="text-sm font-medium text-foreground mb-1">Address</p>
                        <p className="text-sm mb-2">{siteContent.contact.address}</p>
                        <a
                          href={mapsUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-sm text-primary hover:text-primary/80 transition-colors font-medium"
                        >
                          <Navigation className="h-4 w-4" />
                          Get Directions
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Additional Info */}
              <div className="space-y-6">
                <div>
                  <h3 className="text-xl font-semibold mb-6">Visit Us</h3>
                  <div className="space-y-4">
                    <div className="flex items-start gap-3 text-muted-foreground">
                      <div className="p-2 rounded-lg bg-accent/10">
                        <Clock className="h-5 w-5 text-accent-foreground" />
                      </div>
                      <div>
                        <p className="text-sm font-medium text-foreground mb-1">Hours</p>
                        <p className="text-sm">Please call to schedule an appointment</p>
                      </div>
                    </div>

                    <div className="p-4 rounded-lg bg-muted/50 border">
                      <p className="text-sm font-medium mb-2">Owner & Practitioner</p>
                      <p className="text-sm text-muted-foreground">{siteContent.contact.owner}</p>
                    </div>
                  </div>
                </div>

                <div className="pt-4">
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    We look forward to welcoming you to our center. Feel free to reach out with any questions about our services or to schedule your first visit.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
