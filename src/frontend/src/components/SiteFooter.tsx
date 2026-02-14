import { Mail, Phone, MapPin, Heart, Navigation } from 'lucide-react';
import { siteContent } from '../content/siteContent';
import { TroubleshootingHelpBlock } from './TroubleshootingHelpBlock';
import { getMapsUrl } from '../utils/maps';

export function SiteFooter() {
  const currentYear = new Date().getFullYear();
  const appIdentifier = typeof window !== 'undefined' 
    ? encodeURIComponent(window.location.hostname) 
    : 'brahmkuty-acupressure';
  const mapsUrl = getMapsUrl(siteContent.contact.address);

  return (
    <footer className="border-t bg-muted/30">
      <div className="container py-12">
        <div className="mb-8">
          <TroubleshootingHelpBlock />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* Business Info */}
          <div>
            <h3 className="font-semibold text-lg mb-4">{siteContent.businessName}</h3>
            <p className="text-sm text-muted-foreground mb-4">
              {siteContent.tagline}
            </p>
            <p className="text-sm text-muted-foreground">
              Owner: {siteContent.contact.owner}
            </p>
          </div>

          {/* Contact Information */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Contact Us</h3>
            <div className="space-y-3">
              <a 
                href={`mailto:${siteContent.contact.email}`}
                className="flex items-start gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors group"
              >
                <Mail className="h-4 w-4 mt-0.5 flex-shrink-0 group-hover:text-primary" />
                <span className="break-all">{siteContent.contact.email}</span>
              </a>
              <a 
                href={`tel:${siteContent.contact.phone}`}
                className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors group"
              >
                <Phone className="h-4 w-4 flex-shrink-0 group-hover:text-primary" />
                <span>{siteContent.contact.phone}</span>
              </a>
              <div className="space-y-1.5">
                <div className="flex items-start gap-2 text-sm text-muted-foreground">
                  <MapPin className="h-4 w-4 mt-0.5 flex-shrink-0" />
                  <span>{siteContent.contact.address}</span>
                </div>
                <a
                  href={mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 text-sm text-primary hover:text-primary/80 transition-colors font-medium ml-6"
                >
                  <Navigation className="h-3.5 w-3.5" />
                  Get Directions
                </a>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Quick Links</h3>
            <div className="space-y-2">
              {['home', 'about', 'services', 'contact'].map((section) => (
                <button
                  key={section}
                  onClick={() => {
                    const element = document.getElementById(section);
                    if (element) {
                      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
                    }
                  }}
                  className="block text-sm text-muted-foreground hover:text-foreground transition-colors capitalize"
                >
                  {section}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t flex flex-col sm:flex-row justify-between items-center gap-4 text-sm text-muted-foreground">
          <p>© {currentYear} {siteContent.businessName}. All rights reserved.</p>
          <a 
            href={`https://caffeine.ai/?utm_source=Caffeine-footer&utm_medium=referral&utm_content=${appIdentifier}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 hover:text-foreground transition-colors"
          >
            Built with <Heart className="h-4 w-4 text-red-500 fill-red-500" /> using caffeine.ai
          </a>
        </div>
      </div>
    </footer>
  );
}
