import React from 'react';
import { motion } from 'framer-motion';

const AutoridadSection = () => {
  const credentials = [
    {
      title: "IPADE Business School",
      subtitle: "D1, ADEA, TRANSFORMAD",
      description: "Formación directiva de alto nivel. Entendimiento profundo de la realidad empresarial mexicana y toma de decisiones bajo incertidumbre."
    },
    {
      title: "Respaldo Fiscal HEZA",
      subtitle: "Consultoría Integral",
      description: "Estrategias fiscales blindadas. No improvisamos; estructuramos soluciones con estricto apego a la legalidad y eficiencia tributaria."
    },
    {
      title: "Gestión de Siniestros",
      subtitle: "Alto Impacto",
      description: "Cuando ocurre lo impensable, la teoría no sirve. Experiencia probada en la resolución y gestión de crisis patrimoniales complejas."
    }
  ];

  return (
    <section id="trayectoria" className="py-20 md:py-24 bg-white px-6 md:px-8 lg:px-12 border-t border-gray-100">
      <div className="max-w-[1400px] mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-10 md:mb-12"
        >
           <h2 className="text-xs md:text-sm font-bold tracking-[0.2em] uppercase text-gray-400 mb-4">
            Trayectoria y Respaldo
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {credentials.map((cred, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-[#F8F8F8] p-8 md:p-10 group hover:bg-[#F0F0F0] transition-colors duration-500 border border-transparent hover:border-gray-200 rounded-lg sm:rounded-none"
            >
              <h3 className="text-xl md:text-2xl font-black uppercase text-black mb-2 leading-none">
                {cred.title}
              </h3>
              <p className="text-[10px] md:text-xs font-bold tracking-[0.2em] uppercase text-gray-400 mb-4 md:mb-6">
                {cred.subtitle}
              </p>
              <p className="text-sm md:text-base text-gray-600 font-light leading-relaxed">
                {cred.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AutoridadSection;