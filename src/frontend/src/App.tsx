import { SiteHeader } from './components/SiteHeader';
import { SiteFooter } from './components/SiteFooter';
import { HeroSection } from './sections/HeroSection';
import { AboutSection } from './sections/AboutSection';
import { ServicesSection } from './sections/ServicesSection';
import { AppointmentsSection } from './sections/AppointmentsSection';
import { ContactSection } from './sections/ContactSection';
import { AppointmentRequestsAdminSection } from './sections/AppointmentRequestsAdminSection';

function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <SiteHeader />
      <main className="flex-1">
        <HeroSection />
        <AboutSection />
        <ServicesSection />
        <AppointmentsSection />
        <ContactSection />
        <AppointmentRequestsAdminSection />
      </main>
      <SiteFooter />
    </div>
  );
}

export default App;
