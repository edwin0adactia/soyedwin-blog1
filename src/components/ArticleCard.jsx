import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, Clock, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const ArticleCard = ({ article, index }) => {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate(`/cronicas/${article.slug || article.id}`);
  };

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ y: -5 }}
      className="group relative bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 flex flex-col h-full cursor-pointer"
      onClick={handleClick}
    >
      <div className="p-8 md:p-10 flex flex-col h-full">
        {/* Category Badge */}
        <div className="flex justify-between items-start mb-6">
          <span className="inline-block px-3 py-1 bg-gray-50 text-gray-600 text-[10px] font-bold uppercase tracking-widest rounded-sm border border-gray-200 group-hover:border-black group-hover:bg-black group-hover:text-white transition-colors duration-300">
            {article.category}
          </span>
        </div>

        {/* Title */}
        <h3 className="text-xl md:text-2xl font-bold text-gray-900 mb-4 leading-tight group-hover:text-black transition-colors uppercase">
          {article.title}
        </h3>

        {/* Meta info */}
        <div className="flex items-center gap-4 text-xs text-gray-500 font-medium mb-6 uppercase tracking-wider">
          <div className="flex items-center gap-1.5">
            <Calendar className="w-3.5 h-3.5" />
            <span>{article.date}</span>
          </div>
          <span>•</span>
          <div className="flex items-center gap-1.5">
            <Clock className="w-3.5 h-3.5" />
            <span>{article.readTime}</span>
          </div>
        </div>

        {/* Description */}
        <p className="text-gray-600 text-sm leading-relaxed mb-8 flex-grow font-light">
          {article.excerpt || article.description}
        </p>

        {/* Read More Link */}
        <div className="flex items-center text-xs font-bold uppercase tracking-widest text-black mt-auto group/link">
          <span className="mr-2 group-hover/link:underline underline-offset-4">Leer artículo</span>
          <ArrowRight className="w-4 h-4 transform group-hover/link:translate-x-1 transition-transform" />
        </div>
      </div>
      
      {/* Decorative line at bottom */}
      <div className="absolute bottom-0 left-0 w-full h-1 bg-black transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
    </motion.article>
  );
};

export default ArticleCard;