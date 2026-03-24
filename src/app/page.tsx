import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import Hero from '@/components/sections/Hero';
import VisionMission from '@/components/sections/VisionMission';
import Specialities from '@/components/sections/Specialities';
import WhyUs from '@/components/sections/WhyUs';
import CTASection from '@/components/sections/CTASection';

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <VisionMission />
        <WhyUs />
        <Specialities />
        <CTASection />
      </main>
      <Footer />
    </>
  );
}
