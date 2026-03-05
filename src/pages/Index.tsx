import Navigation from '@/components/Navigation';
import HeroSection from '@/components/HeroSection';
import CausesSection from '@/components/CausesSection';
import EffectsSection from '@/components/EffectsSection';
import PreventionSection from '@/components/PreventionSection';
import StatisticsSection from '@/components/StatisticsSection';
import ContactSection from '@/components/ContactSection';
import Footer from '@/components/Footer';

const Index = () => {
  return (
    <div className="min-h-screen">
      <Navigation />
      <main>
        <HeroSection />
        <CausesSection />
        <EffectsSection />
        <PreventionSection />
        <StatisticsSection />
        {/* <ContactSection /> */}
      </main>
      <Footer />
    </div>
  );
};

export default Index;
