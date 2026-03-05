import { Heart, Leaf, Droplet, AlertTriangle } from 'lucide-react';
import effectsImage from '@/assets/pollution.jpg';

const effects = [
  {
    icon: Heart,
    title: 'Human Health',
    description: 'Respiratory diseases, cardiovascular problems, and increased cancer risk. Children and elderly are most vulnerable.',
    color: 'text-destructive',
  },
  {
    icon: Leaf,
    title: 'Plant Life',
    description: 'Reduced photosynthesis, stunted growth, and crop damage. Acid rain harms vegetation and soil quality.',
    color: 'text-secondary',
  },
  {
    icon: Droplet,
    title: 'Water Bodies',
    description: 'Acid rain contaminates water sources, affecting aquatic ecosystems and drinking water quality.',
    color: 'text-primary',
  },
  {
    icon: AlertTriangle,
    title: 'Climate Change',
    description: 'Greenhouse gases trap heat, causing global warming, extreme weather, and ecosystem disruption.',
    color: 'text-orange-500',
  },
];

const EffectsSection = () => {
  return (
    <section id="effects" className="py-24">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Effects of <span className="text-gradient">Air Pollution</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            The far-reaching impact on our health, environment, and future
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Infographic */}
          <div className="animate-fade-in">
            <img
              src={effectsImage}
              alt="Air pollution effects infographic"
              className="w-full rounded-2xl shadow-2xl"
            />
          </div>

          {/* Effects List */}
          <div className="space-y-6">
            {effects.map((effect, index) => (
              <div
                key={index}
                className="flex gap-4 p-6 rounded-xl bg-card border-2 border-border hover:border-primary/50 transition-all duration-300 animate-fade-in card-hover"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className={`${effect.color} flex-shrink-0`}>
                  <effect.icon size={32} />
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-2">{effect.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {effect.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Statistics Banner */}
        <div className="mt-16 gradient-sky rounded-2xl p-8 md:p-12 text-white animate-fade-in">
          <div className="grid md:grid-cols-3 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold mb-2">90%</div>
              <div className="text-white/90">of people breathe polluted air</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">4.2M</div>
              <div className="text-white/90">premature deaths yearly</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">99%</div>
              <div className="text-white/90">of cities exceed WHO limits</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default EffectsSection;
