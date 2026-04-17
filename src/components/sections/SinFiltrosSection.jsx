import React from 'react';
import { motion } from 'framer-motion';
const SinFiltrosSection = () => {
  return <section className="py-24 md:py-32 bg-white px-6 md:px-12">
      <div className="max-w-[1400px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        <div className="lg:col-span-4">
          <motion.h2 initial={{
          opacity: 0,
          y: 20
        }} whileInView={{
          opacity: 1,
          y: 0
        }} viewport={{
          once: true
        }} className="text-4xl md:text-6xl font-black tracking-tight text-black mb-4">PERSPECTIVA REAL</motion.h2>
          <div className="h-1 w-12 bg-black mt-4"></div>
        </div>

        <div className="lg:col-span-8">
          <motion.div initial={{
          opacity: 0,
          y: 20
        }} whileInView={{
          opacity: 1,
          y: 0
        }} viewport={{
          once: true
        }} transition={{
          delay: 0.2
        }} className="space-y-8">
            <p className="text-2xl md:text-3xl font-medium leading-tight text-black">
              La honestidad brutal es mi única política de ventas.
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 pt-8">
              <div>
                <h3 className="text-lg font-bold uppercase tracking-wider mb-4 text-black">Ahorro a Corto Plazo</h3>
                <p className="text-gray-600 leading-relaxed text-lg font-light">
                  No vendo ilusiones de rendimientos mágicos. Si buscas hacerte rico en un año, no soy tu consultor. Si buscas que tu patrimonio sobreviva a las crisis y crezca con solidez matemática, hablemos. La disciplina vence a la especulación.
                </p>
              </div>
              
              <div>
                <h3 className="text-lg font-bold uppercase tracking-wider mb-4 text-black">Actos Constitucionales</h3>
                <p className="text-gray-600 leading-relaxed text-lg font-light">
                  Firmar una póliza sin entender sus implicaciones legales es un riesgo que ningún director debería correr. Desmenuzamos la letra pequeña antes de cualquier compromiso. Tu firma solo va en lo que entiendes al 100%.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>;
};
export default SinFiltrosSection;