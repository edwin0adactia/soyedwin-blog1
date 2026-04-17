import React from 'react';
import { motion } from 'framer-motion';

const MoneyInBlackAndWhite = () => {
  return (
    <section className="py-20 md:py-32 px-4 bg-white">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif font-semibold text-[#1A1A1A] mb-8 leading-tight">
            El Dinero en Blanco y Negro
          </h2>
          
          <div className="prose prose-lg max-w-3xl mx-auto">
            <p className="text-lg md:text-xl text-[#1A1A1A] leading-relaxed mb-6 font-sans">
              En un entorno de incertidumbre, la claridad es el activo más escaso. Mi enfoque es técnico, transparente y orientado a resultados, eliminando el ruido comercial para centrarme en lo que realmente importa: <span className="font-semibold">la preservación de tu legado</span>.
            </p>
            
            <p className="text-lg md:text-xl text-[#1A1A1A] leading-relaxed font-sans">
              Aprendo continuamente a través de la lectura y la observación rigurosa, aplicando principios probados a contextos contemporáneos. No vendo ilusiones; ofrezco estrategias fundamentadas en la realidad fiscal y patrimonial.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default MoneyInBlackAndWhite;