import { Sparkles } from 'lucide-react';
import { siteContent } from '../content/siteContent';

export function ServicesSection() {
  return (
    <section id="services" className="py-20 md:py-28">
      <div className="container">
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
            Our Services
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Personalized wellness services tailored to support your health and vitality
          </p>
        </div>

        {/* Therapy-themed wellness image */}
        <div className="mb-12 md:mb-16 max-w-5xl mx-auto">
          <div className="rounded-2xl overflow-hidden shadow-lg">
            <img 
              src="/assets/generated/brahmkuty-therapy.dim_1400x900.png" 
              alt="Peaceful wellness therapy session at Brahmkuty Acupressure Center showing a calm and professional treatment environment"
              className="w-full h-auto object-cover"
            />
          </div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
          {siteContent.services.map((service, index) => (
            <div 
              key={index}
              className="bg-card rounded-xl p-6 shadow-soft border hover:shadow-lg hover:border-primary/20 transition-all group"
            >
              <div className="mb-4">
                <div className="inline-flex p-3 rounded-lg bg-primary/10 group-hover:bg-primary/20 transition-colors">
                  <Sparkles className="h-6 w-6 text-primary" />
                </div>
              </div>
              <h3 className="text-xl font-semibold mb-3 group-hover:text-primary transition-colors">
                {service.title}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <p className="text-sm text-muted-foreground max-w-2xl mx-auto">
            Each service is customized to meet your individual needs. Contact us to learn more about how we can support your wellness journey.
          </p>
        </div>
      </div>
    </section>
  );
}
