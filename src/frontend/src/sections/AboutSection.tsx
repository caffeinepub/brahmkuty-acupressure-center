import { Heart, Users } from 'lucide-react';
import { siteContent } from '../content/siteContent';

export function AboutSection() {
  return (
    <section id="about" className="py-20 md:py-28 bg-muted/20">
      <div className="container">
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
            About Us
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Dedicated to your wellness journey through traditional healing practices
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 lg:gap-12 max-w-5xl mx-auto">
          {/* Mission Card */}
          <div className="bg-card rounded-xl p-8 shadow-soft border hover:shadow-lg transition-shadow">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-3 rounded-lg bg-primary/10">
                <Heart className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-2xl font-semibold">{siteContent.about.mission.title}</h3>
            </div>
            <p className="text-muted-foreground leading-relaxed">
              {siteContent.about.mission.content}
            </p>
          </div>

          {/* Center Card */}
          <div className="bg-card rounded-xl p-8 shadow-soft border hover:shadow-lg transition-shadow">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-3 rounded-lg bg-accent/10">
                <Users className="h-6 w-6 text-accent-foreground" />
              </div>
              <h3 className="text-2xl font-semibold">{siteContent.about.center.title}</h3>
            </div>
            <p className="text-muted-foreground leading-relaxed">
              {siteContent.about.center.content}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

