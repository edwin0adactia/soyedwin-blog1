import React from 'react';
import MetaTags from '@/components/MetaTags';
import { motion } from 'framer-motion';
import MinimalHeader from '@/components/MinimalHeader';
import ArticleGrid from '@/components/ArticleGrid';
import Footer from '@/components/Footer';

const CronicasPage = () => {
  return (
    <>
      <MetaTags 
        title="Crónicas | Edwin Hernández"
        description="Criterio independiente sobre gestión de riesgos, estrategia empresarial e historia aplicada. Análisis en tu idioma y sin eufemismos."
        keywords="Gestión de Riesgos, Estrategia Empresarial, Criterio Independiente, Finanzas"
        image="https://soyedwin.com/eh-monogram.png"
        url="https://soyedwin.com/cronicas"
        type="website"
      />

      <div className="min-h-screen bg-gray-50 flex flex-col font-sans">
        <MinimalHeader />

        <main className="flex-grow pt-24 pb-20">
          {/* Hero Header Section */}
          <section className="relative px-6 md:px-12 mb-16">
            <div className="max-w-[1400px] mx-auto pt-10 pb-8 border-b border-gray-200">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
              >
                <span className="block text-sm font-bold tracking-[0.2em] uppercase text-gray-400 mb-4">
                  Bitácora de Pensamiento
                </span>
                <h1 className="text-5xl md:text-7xl lg:text-8xl font-black text-black tracking-tighter mb-6">
                  CRÓNICAS
                </h1>
                <p className="text-xl md:text-2xl text-gray-600 max-w-2xl font-light leading-relaxed">
                  Un archivo vivo de reflexiones sobre el dinero, la historia y la conducta humana. Sin filtros ni agendas comerciales.
                </p>
              </motion.div>
            </div>
            
            {/* Background decorative elements */}
            <div className="absolute top-0 right-0 -z-10 w-1/3 h-full bg-gradient-to-l from-gray-100 to-transparent opacity-50" />
          </section>

          {/* Content Section */}
          <section className="px-6 md:px-12">
            <div className="max-w-[1400px] mx-auto">
              <ArticleGrid />
            </div>
          </section>
        </main>

        <Footer />
      </div>
    </>
  );
};

export default CronicasPage;