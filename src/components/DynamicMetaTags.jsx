
import React, { useEffect } from 'react';
import { Helmet } from 'react-helmet-async';

/**
 * DynamicMetaTags Component
 * Injects Open Graph and Twitter Card metadata into the document head for article pages.
 * 
 * @param {Object} props
 * @param {string} props.title - Article title (og:title)
 * @param {string} props.description - Article description (og:description)
 * @param {string} props.url - Full canonical URL to the article (og:url)
 * @param {string} props.image - Article image URL (og:image)
 * @param {string} props.author - Article author name (article:author)
 * @param {string[]} props.keywords - Article keywords (optional)
 * @param {string} props.publishedTime - Article published time (optional)
 */
const DynamicMetaTags = ({ title, description, url, image, author, keywords = [], publishedTime }) => {
  // Validate required props and provide fallbacks
  const safeTitle = title || 'Edwin Hernández | Dinero en Blanco y Negro';
  const safeDescription = description || 'Análisis financiero y estratégico con criterio independiente.';
  const safeUrl = url || 'https://soyedwin.com';
  const safeImage = image || 'https://soyedwin.com/eh-monogram.png';
  const safeAuthor = author || 'Edwin Hernández Lucatero';

  useEffect(() => {
    console.log('🏷️ DynamicMetaTags component rendered with props:', {
      title: safeTitle,
      description: safeDescription?.substring(0, 50) + '...',
      url: safeUrl,
      image: safeImage,
      author: safeAuthor,
      keywordsCount: keywords?.length || 0,
      publishedTime
    });

    // Validation warnings (only if original props were missing)
    if (!title) console.warn('⚠️ DynamicMetaTags: title is missing, using fallback');
    if (!description) console.warn('⚠️ DynamicMetaTags: description is missing, using fallback');
    if (!url) console.warn('⚠️ DynamicMetaTags: url is missing, using fallback');
    if (!image) console.warn('⚠️ DynamicMetaTags: image is missing, using fallback');
    if (!author) console.warn('⚠️ DynamicMetaTags: author is missing, using fallback');

    // Log successful injection
    console.log('✅ Meta tags injected into document head');
  }, [title, description, url, image, author, keywords, publishedTime, safeTitle, safeDescription, safeUrl, safeImage, safeAuthor]);

  const siteName = "Edwin Hernández | Dinero en Blanco y Negro";
  const fullTitle = `${safeTitle} | Edwin Hernández`;

  return (
    <Helmet>
      {/* Primary Meta Tags */}
      <title>{fullTitle}</title>
      <meta name="title" content={fullTitle} />
      <meta name="description" content={safeDescription} />
      {keywords && keywords.length > 0 && (
        <meta name="keywords" content={keywords.join(', ')} />
      )}
      <link rel="canonical" href={safeUrl} />
      <meta name="robots" content="index, follow" />
      <meta name="author" content={safeAuthor} />

      {/* Open Graph / Facebook Meta Tags */}
      <meta property="og:type" content="article" />
      <meta property="og:url" content={safeUrl} />
      <meta property="og:title" content={safeTitle} />
      <meta property="og:description" content={safeDescription} />
      <meta property="og:image" content={safeImage} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta property="og:site_name" content={siteName} />
      <meta property="og:locale" content="es_MX" />

      {/* Article Specific Open Graph Tags */}
      {publishedTime && <meta property="article:published_time" content={publishedTime} />}
      <meta property="article:author" content={safeAuthor} />

      {/* Twitter Card Meta Tags */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:url" content={safeUrl} />
      <meta name="twitter:title" content={safeTitle} />
      <meta name="twitter:description" content={safeDescription} />
      <meta name="twitter:image" content={safeImage} />
      <meta name="twitter:creator" content="@edwinhernandez" />
      <meta name="twitter:site" content="@edwinhernandez" />

      {/* WhatsApp specific (uses Open Graph tags) */}
      <meta property="og:image:secure_url" content={safeImage} />
      <meta property="og:image:type" content="image/jpeg" />
    </Helmet>
  );
};

export default DynamicMetaTags;
