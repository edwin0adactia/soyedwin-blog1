import React from 'react';
import { motion } from 'framer-motion';
import { Scale, Milestone } from 'lucide-react';

const CriterioEnBlancoYNegroSection = () => {
  return (
    <section className="py-20 md:py-24 lg:py-32 bg-white px-6 md:px-8 lg:px-12 border-b border-gray-100">
      <div className="max-w-[1400px] mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12 md:mb-16 lg:mb-24"
        >
          <h2 className="text-xs md:text-sm font-bold tracking-[0.2em] uppercase text-gray-400 mb-3 md:mb-4">
            Manifiesto
          </h2>
          <p className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-black tracking-tight leading-tight max-w-4xl">
            La claridad es la única moneda que nunca se devalúa.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-12 lg:gap-24">
          {/* Block 1 */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="group border-t border-gray-200 pt-6 md:pt-8 hover:border-black transition-colors duration-500"
          >
            <div className="mb-4 md:mb-6">
              <Scale className="w-6 h-6 md:w-8 md:h-8 text-black mb-3 md:mb-4" strokeWidth={1.5} />
              <h3 className="text-xl md:text-2xl font-bold uppercase tracking-tight mb-2">
                El Patrimonio como Derecho
              </h3>
            </div>
            
            <p className="text-base md:text-lg text-gray-600 font-light leading-relaxed mb-6 group-hover:text-black transition-colors duration-300">
              El dinero no es solo un medio de intercambio, es una herramienta de libertad. Hablamos de la democratización de la inteligencia financiera sin tecnicismos innecesarios. Analizamos la historia para entender que los ciclos económicos son, en el fondo, ciclos de comportamiento humano. Tu patrimonio es tu derecho a decir "no" cuando sea necesario.
            </p>
          </motion.div>

          {/* Block 2 */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="group border-t border-gray-200 pt-6 md:pt-8 hover:border-black transition-colors duration-500"
          >
            <div className="mb-4 md:mb-6">
              <Milestone className="w-6 h-6 md:w-8 md:h-8 text-black mb-3 md:mb-4" strokeWidth={1.5} />
              <h3 className="text-xl md:text-2xl font-bold uppercase tracking-tight mb-2">
                Estrategia con Pies en la Tierra
              </h3>
            </div>
            
            <p className="text-base md:text-lg text-gray-600 font-light leading-relaxed mb-6 group-hover:text-black transition-colors duration-300">
              La arquitectura de un legado no se construye con eufemismos ni promesas de marketing. Se construye con ladrillos de realidad, entendiendo los impuestos, la inflación y el riesgo legal como variables constantes, no como sorpresas. Mi rol no es venderte un producto, sino diseñar la estructura que sostenga tu visión cuando tú ya no estés para defenderla.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default CriterioEnBlancoYNegroSection;