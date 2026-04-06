import HeroSection from '../components/HeroSection';
import StatsBar from '../components/StatsBar';
import AboutSection from '../components/AboutSection';
import ProductShowcase from '../components/ProductShowcase';
import FranchiseSection from '../components/FranchiseSection';
import CoreValues from '../components/CoreValues';
import FounderSection from '../components/FounderSection';
import Testimonials from '../components/Testimonials';
import SupportSteps from '../components/SupportSteps';
import PartnerLogos from '../components/PartnerLogos';
import ContactCTA from '../components/ContactCTA';
import FadeInSection from '../components/FadeInSection';

export default function Home() {
  return (
    <main>
      <HeroSection />
      <StatsBar />
      <FadeInSection>
        <AboutSection />
      </FadeInSection>
      <FadeInSection>
        <ProductShowcase />
      </FadeInSection>
      <FadeInSection>
        <FranchiseSection />
      </FadeInSection>
      <CoreValues />
      <FadeInSection>
        <FounderSection />
      </FadeInSection>
      <FadeInSection>
        <Testimonials />
      </FadeInSection>
      <PartnerLogos />
      <FadeInSection>
        <ContactCTA />
      </FadeInSection>
    </main>
  );
}
