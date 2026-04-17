import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { articles } from '@/data/articles';

const CronicasSection = () => {
  const navigate = useNavigate();

  // Get articles sorted by Date descending (newest first)
  const sortedArticles = [...articles].sort((a, b) => new Date(b.date) - new Date(a.date));
  
  // Featured article is the newest one (index 0)
  const featuredArticle = sortedArticles[0];
  
  // Secondary articles are the next 2 (indices 1 to 2)
  // This will show a total of 3 articles (1 featured + 2 secondary)
  const secondaryArticles = sortedArticles.slice(1, 3);

  const handleRead = (articleId) => {
    navigate(`/cronicas/${articleId}`);
  };

  return (
    <section id="cronicas" className="py-20 md:py-24 lg:py-32 bg-[#F9F9F9] px-6 md:px-8 lg:px-12 font-sans">
      <div className="max-w-[1400px] mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 md:mb-16 border-b border-gray-200 pb-6 md:pb-8"
        >
          <div>
            <span className="block text-xs md:text-sm font-bold tracking-[0.2em] uppercase text-gray-400 mb-2">
              Bitácora
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black tracking-tighter text-black uppercase">
              Crónicas en Blanco y Negro
            </h2>
          </div>
          <div className="flex flex-col items-end gap-4 mt-4 md:mt-0">
             <p className="text-sm md:text-base text-gray-500 font-medium max-w-md text-left md:text-right">
              Análisis profundo sobre dinero, historia y comportamiento humano.
            </p>
            <button 
              onClick={() => navigate('/cronicas')}
              className="group flex items-center gap-2 text-sm font-bold uppercase tracking-widest text-black hover:text-gray-600 transition-colors"
            >
              Ver todas las crónicas
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </button>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
          {/* Featured Article */}
          <div className="lg:col-span-7">
            {featuredArticle && (
              <motion.article
                initial={{ opacity: 0, scale: 0.98 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="bg-white p-6 md:p-10 lg:p-12 h-full flex flex-col justify-between group cursor-pointer border border-transparent hover:border-gray-200 hover:shadow-xl transition-all duration-500 rounded-xl lg:rounded-none"
                onClick={() => handleRead(featuredArticle.id || featuredArticle.slug)}
              >
                <div>
                  <div className="flex justify-between items-start mb-6 md:mb-8">
                    <div className="flex items-center gap-3">
                      <span className="bg-black text-white text-[10px] md:text-xs font-bold px-3 py-1 uppercase tracking-widest">
                        Destacado
                      </span>
                      <span className="text-xs text-gray-400 font-medium uppercase tracking-wider">
                        {featuredArticle.date}
                      </span>
                    </div>
                    <ArrowUpRight className="w-5 h-5 md:w-6 md:h-6 text-gray-300 group-hover:text-black transition-colors" />
                  </div>
                  
                  <h3 className="text-2xl md:text-4xl lg:text-5xl font-black leading-[1.1] mb-4 md:mb-6 group-hover:underline decoration-2 underline-offset-4">
                    {featuredArticle.title}
                  </h3>
                  
                  <p className="text-base md:text-xl text-gray-500 font-light leading-relaxed mb-6 md:mb-8">
                    {featuredArticle.excerpt || featuredArticle.description}
                  </p>
                </div>
                
                <div className="flex items-center gap-4 text-xs md:text-sm font-bold uppercase tracking-widest text-black">
                  <span>Leer Artículo Completo</span>
                  <div className="h-[1px] w-8 md:w-12 bg-black group-hover:w-16 md:group-hover:w-24 transition-all duration-300"></div>
                </div>
              </motion.article>
            )}
          </div>

          {/* Secondary Articles List */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            {secondaryArticles.map((article, index) => (
              <motion.article
                key={article.id}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white p-6 md:p-8 border-l-2 border-transparent hover:border-black transition-all cursor-pointer group rounded-lg md:rounded-none shadow-sm md:shadow-none flex-grow"
                onClick={() => handleRead(article.id || article.slug)}
              >
                <div className="flex justify-between items-start mb-2">
                  <span className="text-[10px] md:text-xs font-bold uppercase text-gray-400 tracking-wider block">
                    {article.category} • {article.date}
                  </span>
                  <span className="text-[10px] text-gray-300 font-medium">
                    {article.readTime}
                  </span>
                </div>
                <h4 className="text-lg md:text-xl font-bold mb-3 group-hover:text-gray-700 transition-colors leading-tight">
                  {article.title}
                </h4>
                <p className="text-gray-500 font-light text-sm leading-relaxed line-clamp-2">
                  {article.excerpt || article.description}
                </p>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default CronicasSection;