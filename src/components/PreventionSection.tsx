import { TreePine, Bus, Recycle, Wind, Home, Lightbulb } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import preventionImage from '@/assets/prevention-trees.jpg';

const preventionMeasures = [
  {
    icon: TreePine,
    title: 'Plant Trees',
    description: 'Trees act as natural air filters. Plant native species in your community.',
    action: 'Join tree planting drives',
  },
  {
    icon: Bus,
    title: 'Use Public Transport',
    description: 'Reduce vehicle emissions by carpooling or using public transportation.',
    action: 'Switch to eco-friendly commute',
  },
  {
    icon: Wind,
    title: 'Renewable Energy',
    description: 'Support and use solar, wind, and other clean energy sources.',
    action: 'Install solar panels',
  },
  {
    icon: Recycle,
    title: 'Reduce, Reuse, Recycle',
    description: 'Minimize waste and properly dispose of materials to reduce burning.',
    action: 'Start recycling today',
  },
  {
    icon: Home,
    title: 'Energy Efficiency',
    description: 'Use energy-efficient appliances and improve home insulation.',
    action: 'Upgrade your appliances',
  },
  {
    icon: Lightbulb,
    title: 'Raise Awareness',
    description: 'Educate others about air pollution and its prevention.',
    action: 'Share knowledge',
  },
];

const PreventionSection = () => {
  return (
    <section id="prevention" className="py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="text-gradient">Preventive</span> Measures
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Everyone can make a difference. Start with these actionable steps.
          </p>
        </div>

        {/* Hero Image */}
        <div className="mb-16 animate-fade-in">
          <img
            src={preventionImage}
            alt="People planting trees"
            className="w-full max-w-3xl mx-auto rounded-2xl shadow-2xl"
          />
        </div>

        {/* Prevention Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {preventionMeasures.map((measure, index) => (
            <Card
              key={index}
              className="card-hover border-2 hover:border-secondary animate-fade-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <CardHeader>
                <div className="w-16 h-16 rounded-full bg-secondary/10 flex items-center justify-center mb-4">
                  <measure.icon className="text-secondary" size={32} />
                </div>
                <CardTitle className="text-xl">{measure.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="mb-4 leading-relaxed">
                  {measure.description}
                </CardDescription>
                <div className="text-sm font-medium text-secondary">
                  → {measure.action}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Call to Action */}
        <div className="mt-16 text-center animate-fade-in">
          <div className="inline-block p-8 md:p-12 rounded-2xl bg-gradient-to-br from-secondary/20 to-primary/20 border-2 border-secondary/30">
            <h3 className="text-2xl md:text-3xl font-bold mb-4">
              Every Action Counts
            </h3>
            <p className="text-lg text-muted-foreground mb-6 max-w-2xl">
              Small changes in daily habits can lead to significant improvements in air quality. 
              Start today and inspire others to join the movement.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <span className="px-4 py-2 bg-secondary/20 rounded-full text-sm font-medium">
                #CleanAir
              </span>
              <span className="px-4 py-2 bg-primary/20 rounded-full text-sm font-medium">
                #SustainableLiving
              </span>
              <span className="px-4 py-2 bg-secondary/20 rounded-full text-sm font-medium">
                #GreenFuture
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PreventionSection;
