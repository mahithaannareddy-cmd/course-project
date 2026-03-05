import { Wind } from 'lucide-react';
import { Button } from '@/components/ui/button';
import heroImage from '@/assets/hero-pollution-contrast.jpg';

const HeroSection = () => {
  return (
    <section id="home" className="min-h-screen flex items-center relative overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src={heroImage}
          alt="Contrast between polluted and clean air"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background/95 via-background/70 to-transparent" />
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-3xl animate-fade-in">
          <div className="inline-flex items-center gap-2 bg-primary/10 px-4 py-2 rounded-full mb-6">
            <Wind className="text-primary" size={20} />
            <span className="text-sm font-medium text-primary">Clean Air Initiative</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
            Understanding and Fighting{' '}
            <span className="text-gradient">Air Pollution</span>
          </h1>
          
          <p className="text-xl md:text-2xl text-muted-foreground mb-8 leading-relaxed">
            "Clean air is everyone's right. Together, we can breathe life back into our planet."
          </p>
          
          <div className="flex flex-wrap gap-4">
            <Button size="lg" className="text-lg px-8">
              Learn More
            </Button>
            <Button size="lg" variant="outline" className="text-lg px-8">
              Take Action Now
            </Button>
          </div>
          
          <div className="grid grid-cols-3 gap-8 mt-12 pt-12 border-t border-border/50">
            <div>
              <div className="text-3xl font-bold text-primary mb-1">92%</div>
              <div className="text-sm text-muted-foreground">Global Population Affected</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-primary mb-1">7M</div>
              <div className="text-sm text-muted-foreground">Deaths Annually</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-primary mb-1">$5T</div>
              <div className="text-sm text-muted-foreground">Economic Cost</div>
            </div>
          </div>
        </div>
      </div>

      {/* Animated Elements */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-float">
        <div className="w-8 h-12 rounded-full border-2 border-primary/50 flex items-start justify-center p-2">
          <div className="w-1 h-3 bg-primary rounded-full animate-pulse" />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
