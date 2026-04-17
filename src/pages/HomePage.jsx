import React from 'react';
import MetaTags from '@/components/MetaTags';
import MinimalHeader from '@/components/MinimalHeader';
import HeroSectionMinimal from '@/components/sections/HeroSectionMinimal';
import CriterioEnBlancoYNegroSection from '@/components/sections/CriterioEnBlancoYNegroSection';
import AutoridadSection from '@/components/sections/AutoridadSection';
import CronicasSection from '@/components/sections/CronicasSection';
import ContactSection from '@/components/sections/ContactSection';
import BrevoNewsletterSection from '@/components/BrevoNewsletterSection';
import Footer from '@/components/Footer';

const HomePage = () => {
  return (
    <>
      <MetaTags 
        title="Edwin Hernández | Dinero en Blanco y Negro"
        description="Criterio independiente sobre gestión de riesgos, estrategia empresarial e historia aplicada. Análisis en tu idioma y sin eufemismos."
        keywords="Gestión de Riesgos, Estrategia Empresarial, Criterio Independiente, Alta Dirección, Finanzas"
        image="https://soyedwin.com/eh-monogram.png"
        url="https://soyedwin.com"
        type="website"
      />

      <div className="min-h-screen bg-white text-black selection:bg-black selection:text-white font-sans flex flex-col">
        <MinimalHeader />
        <main className="flex-grow">
          <HeroSectionMinimal />
          <CriterioEnBlancoYNegroSection />
          <AutoridadSection />
          <CronicasSection />
          <BrevoNewsletterSection />
          <ContactSection />
        </main>
        <Footer />
      </div>
    </>
  );
};

export default HomePage;