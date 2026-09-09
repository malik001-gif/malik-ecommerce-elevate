import Navbar from '@/components/Navbar';
import HeroSection from '@/components/HeroSection';
import ResultsSection from '@/components/ResultsSection';
import ExploreSection from '@/components/ExploreSection';
import AboutSection from '@/components/AboutSection';
import ServicesSection from '@/components/ServicesSection';
import PlatformsSection from '@/components/PlatformsSection';
import WhyChooseSection from '@/components/WhyChooseSection';
import PortfolioSection from '@/components/PortfolioSection';
import DifferentSection from '@/components/DifferentSection';
import ProcessSection from '@/components/ProcessSection';
import TestimonialsSection from '@/components/TestimonialsSection';
import UgcSection from '@/components/UgcSection';
import { ugcVideos } from '@/data/ugcVideos';
import PricingSection from '@/components/PricingSection';
import AuditSection from '@/components/AuditSection';
import ResourcesSection from '@/components/ResourcesSection';
import BlogSection from '@/components/BlogSection';
import FaqSection from '@/components/FaqSection';
import ContactSection from '@/components/ContactSection';
import Footer from '@/components/Footer';
import EmailPopup from '@/components/EmailPopup';

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <HeroSection />
      <ResultsSection />
      <ExploreSection />
      <AboutSection />
      <ServicesSection />
      <PlatformsSection />
      <WhyChooseSection />
      <PortfolioSection />
      <DifferentSection />
      <ProcessSection />
      <TestimonialsSection />
      <UgcSection videos={ugcVideos} />
      <PricingSection />
      <AuditSection />
      <ResourcesSection />
      <BlogSection />
      <FaqSection />
      <ContactSection />
      <Footer />
      <EmailPopup />
    </div>
  );
};

export default Index;

