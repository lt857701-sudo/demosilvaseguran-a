import { useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { DifferentialsSection } from './components/DifferentialsSection';
import { FinalCtaSection } from './components/FinalCtaSection';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { MobileMonitoringSection } from './components/MobileMonitoringSection';
import { ReviewsSection } from './components/ReviewsSection';
import { ServicesSection } from './components/ServicesSection';
import { TrustStrip } from './components/TrustStrip';
import type { ServiceItem } from './data/siteData';

export default function App() {
  const [selectedService, setSelectedService] =
    useState<ServiceItem['contactOption']>('Instalação');

  return (
    <div className="min-h-screen flex flex-col bg-surface text-on-surface">
      <Header />

      <main className="flex-1">
        <HeroSection />
        <TrustStrip />
        <ServicesSection onSelectService={setSelectedService} />
        <AboutSection />
        <MobileMonitoringSection />
        <DifferentialsSection />
        <ReviewsSection />
        <FinalCtaSection />
        <ContactSection preselectedService={selectedService} />
      </main>

      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
