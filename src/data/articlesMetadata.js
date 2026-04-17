
import { articles } from './articles';
import { generateMetaDescription, generateOGImage, generateCanonicalURL, validateMetadata, generateOpenGraphMetadata } from '@/lib/metadataHelpers';

export const articlesMetadata = articles.map(article => {
  // Generate Open Graph metadata
  const ogMetadata = generateOpenGraphMetadata(article, 'https://soyedwin.com');
  
  const metadata = {
    id: article.id,
    title: article.metaTitle || article.title,
    description: generateMetaDescription(article.metaDescription || article.description || article.excerpt),
    slug: article.slug,
    keywords: article.keywords || [],
    author: article.author,
    date: article.date,
    published_time: article.published_time,
    image: article.image,
    ogImage: generateOGImage(article.image),
    canonicalUrl: generateCanonicalURL(article.slug),
    // Include all Open Graph metadata
    ...ogMetadata
  };
  
  // Validate during generation
  validateMetadata(metadata);
  
  return metadata;
});

export const getArticleMetadata = (slug) => {
  const metadata = articlesMetadata.find(meta => meta.slug === slug || meta.id.toString() === slug);
  if (metadata) {
    validateMetadata(metadata);
  }
  return metadata;
};
