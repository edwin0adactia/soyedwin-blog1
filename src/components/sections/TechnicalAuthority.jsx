import React from 'react';
import { motion } from 'framer-motion';
import { Shield, FileText, Users } from 'lucide-react';

const TechnicalAuthority = () => {
  const features = [
    {
      icon: Shield,
      title: 'HEZA Consultoría Integral',
      description: 'Especialización en el registro de estrategias fiscales de vida individual con fundamentos sólidos de interés económico.'
    },
    {
      icon: FileText,
      title: 'Estrategia Directa',
      description: 'Edwin actúa como estratega directo, diseñando soluciones personalizadas para cada situación patrimonial.'
    },
    {
      icon: Users,
      title: 'Brazo Ejecutor: Adactia',
      description: 'Adactia opera como el brazo ejecutor, implementando con precisión las estrategias diseñadas.'
    }
  ];

  return (
    <section id="autoridad" className="py-20 md:py-32 px-4 bg-[#1A1A1A] text-white relative overflow-hidden">
      {/* Background Image with Overlay */}
      <div 
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1622128082634-1f9742839291')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat'
        }}
      />
      
      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif font-semibold mb-6">
            Autoridad Técnica
          </h2>
          <p className="text-lg md:text-xl text-gray-300 max-w-3xl mx-auto font-sans">
            Experiencia consolidada en blindaje patrimonial y estructuración fiscal de alta dirección
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="bg-white/5 backdrop-blur-sm rounded-xl p-8 border border-white/10 hover:bg-white/10 transition-all duration-300 hover:shadow-2xl"
            >
              <div className="mb-6">
                <feature.icon className="w-12 h-12 text-[#8B8680]" strokeWidth={1.5} />
              </div>
              <h3 className="text-xl font-serif font-semibold mb-4">{feature.title}</h3>
              <p className="text-gray-300 font-sans leading-relaxed">{feature.description}</p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-16 text-center"
        >
          <p className="text-lg text-gray-300 max-w-3xl mx-auto font-sans leading-relaxed">
            Cada caso es único. Cada estrategia es diseñada con precisión quirúrgica, considerando el contexto legal, fiscal y personal de cada cliente.
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default TechnicalAuthority;