import { Hero } from '../components/sections/Hero';
import { HowItWorksSection } from '../components/sections/HowItWorksSection';
import { CTASection } from '../components/sections/CTASection';
import { FeaturesSection } from '../components/sections/FeaturesSection';
import { BenefitsSection } from '../components/sections/BenefitsSection';
import { StatsSection } from '../components/sections/StatsSection';
import { TestimonialsSection } from '../components/sections/TestimonialsSection';
import { FAQSection } from '../components/sections/FAQSection';

export default function Home() {
  return (
    <>
      <Hero />
      <HowItWorksSection />
      <CTASection />
      <FeaturesSection />
      <BenefitsSection />
      <StatsSection />
      <TestimonialsSection />
      <FAQSection />
    </>
  );
}
