
/**
 * Utility functions for generating and validating metadata.
 */

/**
 * Optimizes image URL for Open Graph (1200x630 recommended size)
 */
export const generateOGImage = (imageUrl) => {
  if (!imageUrl) {
    console.warn('⚠️ generateOGImage: No image URL provided, using fallback');
    return "https://soyedwin.com/eh-monogram.png";
  }
  
  // For Unsplash images, optimize with URL parameters
  if (imageUrl.includes("unsplash.com")) {
    const optimizedUrl = `${imageUrl}?auto=format&fit=crop&w=1200&h=630&q=80`;
    console.log('🖼️ generateOGImage: Optimized Unsplash URL:', optimizedUrl);
    return optimizedUrl;
  }
  
  console.log('🖼️ generateOGImage: Using original image URL:', imageUrl);
  return imageUrl;
};

/**
 * Generates a clean meta description (max 160 characters)
 */
export const generateMetaDescription = (description) => {
  if (!description) {
    console.warn('⚠️ generateMetaDescription: Empty description provided');
    return "";
  }
  
  // Remove HTML tags if present
  const cleanDesc = description.replace(/<[^>]*>?/gm, '');
  
  if (cleanDesc.length <= 160) {
    return cleanDesc;
  }
  
  const truncated = `${cleanDesc.substring(0, 157)}...`;
  console.log('✂️ generateMetaDescription: Truncated to 160 chars');
  return truncated;
};

/**
 * Generates canonical URL for an article
 */
export const generateCanonicalURL = (slug, baseURL = "https://soyedwin.com") => {
  if (!slug) {
    console.warn('⚠️ generateCanonicalURL: No slug provided, returning base URL');
    return `${baseURL}/cronicas`;
  }
  
  const canonicalUrl = `${baseURL}/cronicas/${slug}`;
  console.log('🔗 generateCanonicalURL:', canonicalUrl);
  return canonicalUrl;
};

/**
 * Extracts the first paragraph from HTML content
 * @param {string} content - HTML content string
 * @returns {string} - First paragraph text without HTML tags
 */
const extractFirstParagraph = (content) => {
  if (!content) return "";
  
  // Remove all HTML tags
  const cleanText = content.replace(/<[^>]*>?/gm, '');
  
  // Find first meaningful paragraph (more than 50 characters)
  const paragraphs = cleanText.split('\n').filter(p => p.trim().length > 50);
  
  if (paragraphs.length === 0) {
    return cleanText.substring(0, 160);
  }
  
  const firstPara = paragraphs[0].trim();
  return firstPara.length <= 160 ? firstPara : `${firstPara.substring(0, 157)}...`;
};

/**
 * Generates complete Open Graph metadata for an article
 * @param {Object} article - Article object with title, excerpt, content, slug, image, etc.
 * @param {string} baseURL - Base URL of the website (default: window.location.origin)
 * @returns {Object} - Object containing all Open Graph metadata fields
 */
export const generateOpenGraphMetadata = (article, baseURL = null) => {
  console.log('🔧 generateOpenGraphMetadata called with:', {
    articleId: article?.id,
    articleSlug: article?.slug,
    articleTitle: article?.title,
    hasBaseURL: !!baseURL
  });

  if (!article) {
    console.error('❌ generateOpenGraphMetadata: article is null or undefined');
    return null;
  }

  // Use provided baseURL or fallback to window.location.origin or hardcoded fallback
  const finalBaseURL = baseURL || (typeof window !== 'undefined' ? window.location.origin : 'https://soyedwin.com');
  console.log('🌐 generateOpenGraphMetadata: Using baseURL:', finalBaseURL);

  // Validate required fields
  if (!article.slug && !article.title) {
    console.error('❌ generateOpenGraphMetadata: article missing both slug and title', article);
    return null;
  }

  // og:title - Use article title
  const title = article.title || article.metaTitle || "";
  
  // og:description - Priority: excerpt > metaDescription > description > first paragraph from content
  let description = "";
  if (article.excerpt && article.excerpt.trim().length > 0) {
    description = generateMetaDescription(article.excerpt);
    console.log('📝 Using excerpt for description');
  } else if (article.metaDescription && article.metaDescription.trim().length > 0) {
    description = generateMetaDescription(article.metaDescription);
    console.log('📝 Using metaDescription for description');
  } else if (article.description && article.description.trim().length > 0) {
    description = generateMetaDescription(article.description);
    console.log('📝 Using description for description');
  } else if (article.content) {
    description = extractFirstParagraph(article.content);
    console.log('📝 Using extracted first paragraph for description');
  }

  // og:url - Complete URL to the article
  const url = article.slug 
    ? `${finalBaseURL}/cronicas/${article.slug}` 
    : finalBaseURL;

  // og:image - Use article image if available, fallback to default
  const image = generateOGImage(article.image);

  // article:author - Use article author or default to Edwin Hernández Lucatero
  const author = article.author || "Edwin Hernández Lucatero";

  // Validate all values are non-empty strings
  if (!title || !description || !url || !image) {
    console.error('❌ generateOpenGraphMetadata: Missing required OG fields', {
      hasTitle: !!title,
      hasDescription: !!description,
      hasUrl: !!url,
      hasImage: !!image
    });
  }

  const metadata = {
    title,
    description,
    url,
    image,
    author,
    keywords: article.keywords || [],
    publishedTime: article.published_time || article.date || ""
  };

  console.log('✅ generateOpenGraphMetadata: Successfully generated metadata:', {
    title,
    description: description.substring(0, 50) + '...',
    url,
    image,
    author,
    keywordsCount: metadata.keywords.length,
    publishedTime: metadata.publishedTime
  });

  return metadata;
};

export const validateMetadata = (metadata) => {
  const requiredFields = ['title', 'description'];
  const missing = requiredFields.filter(field => !metadata[field]);
  
  if (missing.length > 0) {
    console.warn(`⚠️ Metadata validation warning: Missing fields: ${missing.join(', ')}`);
    return false;
  }
  
  return true;
};

/**
 * Validates Open Graph metadata object
 * @param {Object} ogMetadata - Open Graph metadata object
 * @returns {boolean} - True if valid, false otherwise
 */
export const validateOpenGraphMetadata = (ogMetadata) => {
  if (!ogMetadata) {
    console.warn('⚠️ validateOpenGraphMetadata: metadata is null or undefined');
    return false;
  }

  const requiredFields = ['title', 'description', 'url', 'image'];
  const missing = requiredFields.filter(field => !ogMetadata[field] || ogMetadata[field].trim().length === 0);
  
  if (missing.length > 0) {
    console.warn(`⚠️ Open Graph validation warning: Missing or empty fields: ${missing.join(', ')}`);
    console.warn('Current metadata:', ogMetadata);
    return false;
  }
  
  console.log('✅ validateOpenGraphMetadata: All required fields present');
  return true;
};
