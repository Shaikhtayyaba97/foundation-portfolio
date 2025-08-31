import Header from '@/components/layout/header';
import Hero from '@/components/sections/hero';
import AboutUs from '@/components/sections/about-us';
import OurCauses from '@/components/sections/our-causes';
import ImpactStatistics from '@/components/sections/impact-statistics';
import SuccessStories from '@/components/sections/success-stories';
import DonationSection from '@/components/sections/donation';
import VolunteerSignup from '@/components/sections/volunteer-signup';
import Contact from '@/components/sections/contact';
import { AnimatedSection } from '@/components/animated-section';
import Footer from '@/components/layout/footer';

export default function Home() {
  return (
    <div className="flex flex-col min-h-[100dvh] bg-background">
      <Header />
      <main className="flex-1">
        <Hero />
        <AnimatedSection>
          <AboutUs />
        </AnimatedSection>
        <AnimatedSection>
          <OurCauses />
        </AnimatedSection>
        <AnimatedSection>
          <ImpactStatistics />
        </AnimatedSection>
        <AnimatedSection>
          <SuccessStories />
        </AnimatedSection>
        <AnimatedSection>
          <DonationSection />
        </AnimatedSection>
        <AnimatedSection>
          <VolunteerSignup />
        </AnimatedSection>
        <AnimatedSection>
          <Contact />
        </AnimatedSection>
      </main>
      <Footer />
    </div>
  );
}
