import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { siteContent } from '../content/siteContent';
import { LoginButton } from './LoginButton';
import { WebsiteLinkAction } from './WebsiteLinkAction';
import { useInternetIdentity } from '../hooks/useInternetIdentity';
import { useIsCallerAdmin } from '../hooks/useQueries';

export function SiteHeader() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { identity } = useInternetIdentity();
  const { data: isAdmin, isLoading: isAdminLoading } = useIsCallerAdmin();

  const isAuthenticated = !!identity;
  const showAdminNav = isAuthenticated && isAdmin === true && !isAdminLoading;

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setMobileMenuOpen(false);
    }
  };

  const navItems = [
    { label: 'Home', id: 'home' },
    { label: 'About', id: 'about' },
    { label: 'Services', id: 'services' },
    { label: 'Appointments', id: 'appointments' },
    { label: 'Contact', id: 'contact' },
  ];

  // Add admin nav item only when authenticated AND admin
  const allNavItems = showAdminNav
    ? [...navItems, { label: 'Appointment Requests', id: 'admin-appointments' }]
    : navItems;

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between">
        <div className="flex items-center gap-3">
          <img 
            src="/assets/generated/brahmkuty-logo.dim_512x512.png" 
            alt="Brahmkuty Acupressure Center Logo" 
            className="h-10 w-10 object-contain"
          />
          <div className="flex flex-col">
            <span className="font-semibold text-lg leading-tight">{siteContent.businessName}</span>
            <span className="text-xs text-muted-foreground hidden sm:block">{siteContent.tagline}</span>
          </div>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-4">
          {allNavItems.map((item) => (
            <button
              key={item.id}
              onClick={() => scrollToSection(item.id)}
              className="text-sm font-medium text-foreground/80 hover:text-foreground transition-colors"
            >
              {item.label}
            </button>
          ))}
          <WebsiteLinkAction />
          <LoginButton />
        </nav>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden p-2 hover:bg-accent rounded-md transition-colors"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle menu"
        >
          {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Navigation */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t bg-background">
          <nav className="container py-4 flex flex-col gap-2">
            {allNavItems.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className="text-left px-4 py-2 text-sm font-medium text-foreground/80 hover:text-foreground hover:bg-accent rounded-md transition-colors"
              >
                {item.label}
              </button>
            ))}
            <div className="px-4 py-2 flex flex-col gap-2">
              <WebsiteLinkAction />
              <LoginButton />
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
