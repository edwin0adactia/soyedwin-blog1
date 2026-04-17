import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useToast } from '@/components/ui/use-toast';

const BlogSection = () => {
  const { toast } = useToast();

  const articles = [
    {
      category: 'Finanzas Personales',
      title: 'El Mito de la Diversificación: Por Qué Menos es Más en Gestión Patrimonial',
      excerpt: 'La diversificación extrema diluye el poder del conocimiento profundo. Exploramos por qué concentrar inteligentemente supera al enfoque tradicional.',
      categoryColor: 'bg-blue-600'
    },
    {
      category: 'Historia de México',
      title: 'Lecciones Fiscales del Porfiriato: Estabilidad y Concentración de Riqueza',
      excerpt: 'Un análisis histórico de cómo las políticas fiscales del Porfiriato crearon estructuras de preservación patrimonial que perduran hasta hoy.',
      categoryColor: 'bg-green-600'
    },
    {
      category: 'Gestión de Riesgos',
      title: 'El Silencio como Estrategia: Blindaje Patrimonial en Tiempos de Incertidumbre',
      excerpt: 'En un mundo ruidoso, el silencio estratégico es la mejor defensa. Cómo la discreción protege más que cualquier muralla legal.',
      categoryColor: 'bg-purple-600'
    },
    {
      category: 'Finanzas Personales',
      title: 'Fondos de Vida: La Arquitectura Fiscal que Preserva Legados',
      excerpt: 'Desglosando la mecánica y el fundamento de las estructuras fiscales de vida individual con interés económico genuino.',
      categoryColor: 'bg-blue-600'
    },
    {
      category: 'Historia del Mundo',
      title: 'Del Oro de Midas al Bitcoin: Una Reflexión sobre el Valor Real',
      excerpt: 'Desde la antigüedad hasta la era digital, exploramos qué convierte algo en verdaderamente valioso más allá de las modas.',
      categoryColor: 'bg-amber-600'
    }
  ];

  const handleReadArticle = () => {
    toast({
      title: "🚧 Artículo Próximamente",
      description: "Las Crónicas del Riesgo están en desarrollo. ¡Solicita contenido específico en tu próxima consulta!",
    });
  };

  return (
    <section id="cronicas" className="py-20 md:py-32 px-4 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif font-semibold text-[#1A1A1A] mb-6">
            Crónicas del Riesgo
          </h2>
          <p className="text-lg md:text-xl text-[#8B8680] max-w-3xl mx-auto font-sans">
            Reflexiones profundas sobre finanzas, historia y gestión de riesgos
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {articles.map((article, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 hover:scale-105 overflow-hidden group"
            >
              <div className="p-6">
                <div className={`${article.categoryColor} text-white text-xs font-semibold px-3 py-1 rounded-full inline-block mb-4`}>
                  {article.category}
                </div>
                
                <h3 className="text-xl font-serif font-semibold text-[#1A1A1A] mb-3 leading-tight group-hover:text-[#8B8680] transition-colors">
                  {article.title}
                </h3>
                
                <p className="text-gray-600 font-sans mb-6 leading-relaxed">
                  {article.excerpt}
                </p>
                
                <Button
                  variant="ghost"
                  onClick={handleReadArticle}
                  className="group/btn p-0 h-auto font-sans font-medium text-[#1A1A1A] hover:text-[#8B8680] transition-colors"
                >
                  Leer Crónica
                  <ArrowRight className="ml-2 w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                </Button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BlogSection;