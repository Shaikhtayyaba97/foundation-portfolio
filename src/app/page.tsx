import Header from '@/components/layout/header';
import Hero from '@/components/sections/hero';
import AboutUs from '@/components/sections/about-us';
import OngoingProjects from '@/components/sections/ongoing-projects';
import ImpactStatistics from '@/components/sections/impact-statistics';
import SuccessStories from '@/components/sections/success-stories';
import DonationSection from '@/components/sections/donation';
import VolunteerSignup from '@/components/sections/volunteer-signup';
import Partners from '@/components/sections/partners';
import Footer from '@/components/layout/footer';

export default function Home() {
  return (
    <div className="flex flex-col min-h-[100dvh] bg-background">
      <Header />
      <main className="flex-1">
        <Hero />
        <AboutUs />
        <OngoingProjects />
        <ImpactStatistics />
        <SuccessStories />
        <DonationSection />
        <VolunteerSignup />
        <Partners />
      </main>
      <Footer />
    </div>
  );
}
