import Navbar from '@/components/layout/Navbar';
import ScrollProgress from '@/components/layout/ScrollProgress';
import BackToTop from '@/components/layout/BackToTop';
import SmoothScrollInit from '@/components/layout/SmoothScrollInit';
import HeroSection from '@/components/sections/HeroSection';
import TrustedBySection from '@/components/sections/TrustedBySection';
import AboutSection from '@/components/sections/AboutSection';
import ServicesSection from '@/components/sections/ServicesSection';
import WhyChooseSection from '@/components/sections/WhyChooseSection';
import ProjectsSection from '@/components/sections/ProjectsSection';
import ProcessSection from '@/components/sections/ProcessSection';
import EquipmentSection from '@/components/sections/EquipmentSection';
import TeamSection from '@/components/sections/TeamSection';
import SustainabilitySection from '@/components/sections/SustainabilitySection';
import BlogSection from '@/components/sections/BlogSection';
import FAQSection from '@/components/sections/FAQSection';
import ContactSection from '@/components/sections/ContactSection';
import Footer from '@/components/layout/Footer';

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <SmoothScrollInit />
      <ScrollProgress />
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <div className="section-lazy">
          <TrustedBySection />
        </div>
        <div className="section-lazy">
          <AboutSection />
        </div>
        <div className="section-lazy">
          <ServicesSection />
        </div>
        <div className="section-lazy">
          <WhyChooseSection />
        </div>
        <div className="section-lazy">
          <ProjectsSection />
        </div>
        <div className="section-lazy">
          <ProcessSection />
        </div>
        <div className="section-lazy">
          <EquipmentSection />
        </div>
        <div className="section-lazy">
          <TeamSection />
        </div>
        <div className="section-lazy">
          <SustainabilitySection />
        </div>
        <div className="section-lazy">
          <BlogSection />
        </div>
        <div className="section-lazy">
          <FAQSection />
        </div>
        <div className="section-lazy">
          <ContactSection />
        </div>
      </main>
      <Footer />
      <BackToTop />
    </div>
  );
}
