import { useState } from 'react';
import { Header } from './components/Header';
import { MobileContactBar } from './components/MobileContactBar';
import { ServiceModal } from './components/ServiceModal';
import { HeroSection } from './sections/HeroSection';
import { ServicesOverviewSection } from './sections/ServicesOverviewSection';
import { TailoringSection } from './sections/TailoringSection';
import { WorkwearSection } from './sections/WorkwearSection';
import { LombardRentalSection } from './sections/LombardRentalSection';
import { AboutSection } from './sections/AboutSection';
import { GallerySection } from './sections/GallerySection';
import { FaqSection } from './sections/FaqSection';
import { ContactSection } from './sections/ContactSection';
import { Footer } from './sections/Footer';
import type { MainService } from './data/services';

export default function App() {
  const [selectedService, setSelectedService] = useState<MainService | null>(null);

  return (
    <div className="min-h-screen bg-[#F7F5F0] text-[#262B30]">
      <a
        href="#turinys"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-[#18283B] focus:px-4 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-[#F7F5F0]"
      >
        Pereiti prie pagrindinio turinio
      </a>

      <Header />

      <main id="turinys">
        <HeroSection />
        <ServicesOverviewSection onSelectService={setSelectedService} />
        <TailoringSection />
        <WorkwearSection />
        <LombardRentalSection />
        <AboutSection />
        <GallerySection />
        <FaqSection />
        <ContactSection />
      </main>

      <Footer />
      <MobileContactBar />

      {selectedService && (
        <ServiceModal
          service={selectedService}
          onClose={() => setSelectedService(null)}
        />
      )}
    </div>
  );
}
