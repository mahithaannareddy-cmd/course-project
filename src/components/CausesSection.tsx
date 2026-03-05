import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import factoryIcon from '@/assets/cause-factory.png';
import vehiclesIcon from '@/assets/cause-vehicles.png';
import fossilFuelsIcon from '@/assets/cause-fossil-fuels.png';
import deforestationIcon from '@/assets/cause-deforestation.png';

const causes = [
  {
    icon: factoryIcon,
    title: 'Industrial Emissions',
    description: 'Factories and power plants release harmful pollutants including sulfur dioxide, nitrogen oxides, and particulate matter into the atmosphere.',
  },
  {
    icon: vehiclesIcon,
    title: 'Vehicle Emissions',
    description: 'Cars, trucks, and other vehicles emit carbon monoxide, nitrogen oxides, and hydrocarbons that contribute significantly to urban air pollution.',
  },
  {
    icon: fossilFuelsIcon,
    title: 'Burning Fossil Fuels',
    description: 'Coal, oil, and natural gas combustion for energy and heating releases massive amounts of CO2 and other greenhouse gases.',
  },
  {
    icon: deforestationIcon,
    title: 'Deforestation',
    description: 'Cutting down forests removes natural air filters and releases stored carbon, while reducing oxygen production capacity.',
  },
];

const CausesSection = () => {
  return (
    <section id="causes" className="py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Causes of <span className="text-gradient">Air Pollution</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Understanding the sources helps us fight back effectively
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {causes.map((cause, index) => (
            <Card 
              key={index} 
              className="card-hover border-2 animate-fade-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <CardHeader>
                <div className="w-24 h-24 mx-auto mb-4 rounded-full bg-primary/10 flex items-center justify-center">
                  <img 
                    src={cause.icon} 
                    alt={cause.title}
                    className="w-16 h-16 object-contain"
                  />
                </div>
                <CardTitle className="text-center text-xl">{cause.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-center leading-relaxed">
                  {cause.description}
                </CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CausesSection;
