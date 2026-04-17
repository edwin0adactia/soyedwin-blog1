
import { articles } from '../data/articles.js';

/**
 * Get article by slug or ID
 * @param {string} slugOrId - Article slug or ID
 * @returns {Object|null} - Article object or null if not found
 */
export const getArticleBySlug = (slugOrId) => {
  if (!slugOrId) {
    console.warn('⚠️ getArticleBySlug: No slug provided');
    return null;
  }

  // Decode URL-encoded slug
  const decodedSlug = decodeURIComponent(slugOrId);
  
  console.log('🔍 Looking for article with slug/id:', decodedSlug);
  
  // Search by slug first, then by ID
  const article = articles.find(
    a => a.slug === decodedSlug || a.id.toString() === decodedSlug
  );
  
  if (article) {
    console.log('✅ Found article:', article.title);
    return article;
  }
  
  console.warn('❌ Article not found for slug/id:', decodedSlug);
  return null;
};

/**
 * Get all articles
 * @returns {Array} - Array of all articles
 */
export const getAllArticles = () => {
  return articles;
};

/**
 * Validate article has required metadata for Open Graph
 * @param {Object} article - Article object
 * @returns {boolean} - True if valid, false otherwise
 */
export const validateArticleMetadata = (article) => {
  if (!article) return false;
  
  const requiredFields = ['title', 'slug', 'description', 'image'];
  const missingFields = requiredFields.filter(field => !article[field]);
  
  if (missingFields.length > 0) {
    console.warn(`⚠️ Article "${article.title}" missing fields:`, missingFields);
    return false;
  }
  
  return true;
};
