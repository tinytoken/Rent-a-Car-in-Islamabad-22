import React from 'react';
import { SchemaMarkup } from './components/seo/SchemaMarkup';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { Hero } from './components/home/Hero';
import { TrustSection } from './components/home/TrustSection';
import { ServicesSection } from './components/home/ServicesSection';
import { AboutSection } from './components/home/AboutSection';
import { AreasServed } from './components/home/AreasServed';
import { TouristSection } from './components/home/TouristSection';
import { VehicleSection } from './components/home/VehicleSection';
import { FAQSection } from './components/home/FAQSection';
import { CTASection } from './components/home/CTASection';
import { WhatsAppButton } from './components/ui/WhatsAppButton';

export default function App() {
  return (
    <div className="min-h-screen bg-white font-sans selection:bg-emerald-500 selection:text-white">
      <SchemaMarkup />
      <Navbar />
      <Hero />
      <TrustSection />
      <ServicesSection />
      <AboutSection />
      <AreasServed />
      <TouristSection />
      <VehicleSection />
      <FAQSection />
      <CTASection />
      <Footer />
      <WhatsAppButton />
    </div>
  );
}
