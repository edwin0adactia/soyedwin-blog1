import React, { useState } from 'react';
import ArticlePreviewCard from './ArticlePreviewCard';
import { motion, AnimatePresence } from 'framer-motion';
import { articles } from '@/data/articles';

const ArticleGrid = () => {
  const [selectedCategory, setSelectedCategory] = useState('Todas');

  const categories = ['Todas', ...new Set(articles.map(article => article.category))];
  // Sort properly descending by date string interpretation
  const sortedArticles = [...articles].sort((a, b) => new Date(b.date) - new Date(a.date));
  
  const filteredArticles = selectedCategory === 'Todas' 
    ? sortedArticles 
    : sortedArticles.filter(article => article.category === selectedCategory);

  return (
    <div className="w-full">
      {/* Filter Tabs */}
      <div className="flex flex-wrap gap-3 mb-12 justify-center md:justify-start">
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => setSelectedCategory(category)}
            className={`px-5 py-2 rounded-full text-xs font-bold uppercase tracking-widest transition-all duration-300 ${
              selectedCategory === category
                ? 'bg-black text-white shadow-lg'
                : 'bg-white text-gray-500 hover:bg-gray-100 border border-gray-200'
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      {/* Grid */}
      <motion.div 
        layout
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10"
      >
        <AnimatePresence>
          {filteredArticles.map((article, index) => (
            <ArticlePreviewCard key={article.id} article={article} index={index} />
          ))}
        </AnimatePresence>
      </motion.div>

      {/* Empty State */}
      {filteredArticles.length === 0 && (
        <div className="text-center py-20 text-gray-400 font-sans">
          <p>No se encontraron artículos en esta categoría.</p>
        </div>
      )}
    </div>
  );
};

export default ArticleGrid;