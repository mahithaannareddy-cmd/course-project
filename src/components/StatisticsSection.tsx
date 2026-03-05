import { useEffect, useState, useRef } from 'react';
import { TrendingDown, Users, DollarSign, Skull, LucideIcon } from 'lucide-react';

interface StatItemProps {
  icon: LucideIcon;
  value: number;
  suffix: string;
  label: string;
  duration?: number;
}

const StatItem = ({ icon: Icon, value, suffix, label, duration = 2000 }: StatItemProps) => {
  const [count, setCount] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => {
      if (ref.current) {
        observer.unobserve(ref.current);
      }
    };
  }, []);

  useEffect(() => {
    if (!isVisible) return;

    let startTime: number;
    const animateCount = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = timestamp - startTime;
      const percentage = Math.min(progress / duration, 1);
      
      const easeOutQuart = 1 - Math.pow(1 - percentage, 4);
      setCount(Math.floor(easeOutQuart * value));

      if (percentage < 1) {
        requestAnimationFrame(animateCount);
      }
    };

    requestAnimationFrame(animateCount);
  }, [isVisible, value, duration]);

  return (
    <div
      ref={ref}
      className="text-center p-8 rounded-2xl bg-card border-2 border-border hover:border-primary/50 transition-all duration-300 card-hover"
    >
      <div className="flex justify-center mb-4">
        <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
          <Icon className="text-primary" size={32} />
        </div>
      </div>
      <div className="text-4xl md:text-5xl font-bold mb-2 text-primary animate-counter">
        {count.toLocaleString()}{suffix}
      </div>
      <div className="text-muted-foreground font-medium">{label}</div>
    </div>
  );
};

const StatisticsSection = () => {
  return (
    <section id="statistics" className="py-24 gradient-sky text-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            The Numbers Don't Lie
          </h2>
          <p className="text-xl text-white/90 max-w-2xl mx-auto">
            Global statistics that demand immediate action
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          <StatItem
            icon={Users}
            value={92}
            suffix="%"
            label="People Breathing Polluted Air"
          />
          <StatItem
            icon={Skull}
            value={7}
            suffix="M"
            label="Deaths Annually"
          />
          <StatItem
            icon={DollarSign}
            value={5}
            suffix="T"
            label="Economic Cost (USD)"
          />
          <StatItem
            icon={TrendingDown}
            value={25}
            suffix="%"
            label="Reduction Target by 2030"
          />
        </div>

        {/* Key Facts */}
        <div className="grid md:grid-cols-2 gap-8 animate-fade-in">
          <div className="p-6 md:p-8 rounded-xl bg-white/10 backdrop-blur-sm border border-white/20">
            <h3 className="text-2xl font-bold mb-4">Did You Know?</h3>
            <ul className="space-y-3">
              <li className="flex gap-3">
                <span className="text-white/80">•</span>
                <span>Air pollution is the 4th leading risk factor for early death globally</span>
              </li>
              <li className="flex gap-3">
                <span className="text-white/80">•</span>
                <span>Indoor air pollution can be 2-5 times worse than outdoor air</span>
              </li>
              <li className="flex gap-3">
                <span className="text-white/80">•</span>
                <span>Children are more vulnerable due to their developing respiratory systems</span>
              </li>
            </ul>
          </div>

          <div className="p-6 md:p-8 rounded-xl bg-white/10 backdrop-blur-sm border border-white/20">
            <h3 className="text-2xl font-bold mb-4">Global Impact</h3>
            <ul className="space-y-3">
              <li className="flex gap-3">
                <span className="text-white/80">•</span>
                <span>99% of the world's population lives in places exceeding WHO air quality guidelines</span>
              </li>
              <li className="flex gap-3">
                <span className="text-white/80">•</span>
                <span>Low and middle-income countries bear 90% of the air pollution burden</span>
              </li>
              <li className="flex gap-3">
                <span className="text-white/80">•</span>
                <span>Air pollution causes more deaths than malaria and HIV/AIDS combined</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default StatisticsSection;
