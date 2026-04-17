import React from 'react';
import { motion } from 'framer-motion';
import { BookOpen, Dumbbell, Users } from 'lucide-react';

const PersonalProfile = () => {
  const traits = [
    {
      icon: BookOpen,
      label: 'Lector Voraz',
      description: 'La lectura continua alimenta el pensamiento crítico'
    },
    {
      icon: Dumbbell,
      label: 'Disciplina Física',
      description: 'El ejercicio forja la mentalidad resiliente'
    },
    {
      icon: Users,
      label: 'Padre de Familia',
      description: 'La protección del legado comienza en casa'
    }
  ];

  return (
    <section id="perfil" className="py-20 md:py-32 px-4 bg-white">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif font-semibold text-[#1A1A1A] mb-6">
            Más Allá del Consultor
          </h2>
          <p className="text-lg md:text-xl text-[#8B8680] max-w-3xl mx-auto font-sans">
            35 años. Padre de familia. Apasionado por la lectura y el ejercicio.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {traits.map((trait, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="text-center"
            >
              <div className="inline-flex items-center justify-center w-16 h-16 mb-4 bg-[#1A1A1A] rounded-full">
                <trait.icon className="w-8 h-8 text-white" strokeWidth={1.5} />
              </div>
              <h3 className="text-xl font-serif font-semibold text-[#1A1A1A] mb-2">
                {trait.label}
              </h3>
              <p className="text-gray-600 font-sans">
                {trait.description}
              </p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="bg-[#1A1A1A] text-white rounded-2xl p-8 md:p-12 text-center"
        >
          <blockquote className="text-2xl md:text-3xl font-serif font-medium leading-relaxed mb-6">
            "La disciplina física y mental es la misma que aplico al proteger legados"
          </blockquote>
          <p className="text-gray-300 font-sans text-lg">
            — Edwin Hernández
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="mt-12 text-center"
        >
          <p className="text-lg text-gray-600 max-w-3xl mx-auto font-sans leading-relaxed">
            Creo en el aprendizaje constante, la reflexión profunda y la acción medida. Cada libro leído, cada sesión de entrenamiento, cada momento con mi familia refuerza mi compromiso con la excelencia y la responsabilidad.
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default PersonalProfile;