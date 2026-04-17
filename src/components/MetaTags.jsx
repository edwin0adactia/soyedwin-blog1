import React from 'react';
import { Helmet } from 'react-helmet-async';

const MetaTags = ({ 
  title, 
  description, 
  image, 
  url, 
  type = 'website', 
  publishedTime, 
  modifiedTime,
  author = 'Edwin Hernández Lucatero',
  siteName = 'Edwin Hernández | Dinero en Blanco y Negro',
  locale = 'es_ES',
  keywords = ''
}) => {
  // Enforce Professional EH Monogram as default image across all pages
  const defaultImage = "https://soyedwin.com/eh-monogram.png"; // Placeholder for actual monogram
  const metaImage = image || defaultImage;
  const metaTitle = title || "Edwin Hernández | Dinero en Blanco y Negro";
  const metaDescription = description || "Criterio independiente sobre gestión de riesgos, estrategia empresarial e historia aplicada. Análisis en tu idioma y sin eufemismos.";
  const metaUrl = url || "https://soyedwin.com";
  
  // Base JSON-LD Schema
  let schemaData = {};

  if (type === 'article') {
    schemaData = {
      "@context": "https://schema.org",
      "@type": "Article",
      "headline": metaTitle,
      "description": metaDescription,
      "image": metaImage,
      "author": {
        "@type": "Person",
        "name": author
      },
      "publisher": {
        "@type": "Organization",
        "name": siteName,
        "logo": {
          "@type": "ImageObject",
          "url": defaultImage
        }
      },
      "datePublished": publishedTime || new Date().toISOString(),
      "dateModified": modifiedTime || publishedTime || new Date().toISOString(),
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": metaUrl
      }
    };
  } else if (url && url.includes('/cronicas')) {
    schemaData = {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      "name": metaTitle,
      "description": metaDescription,
      "url": metaUrl
    };
  } else {
    schemaData = {
      "@context": "https://schema.org",
      "@type": "Organization",
      "name": "Edwin Hernández",
      "url": "https://soyedwin.com",
      "logo": defaultImage,
      "sameAs": [
        "https://twitter.com/soyedwin"
      ]
    };
  }

  return (
    <Helmet>
      {/* Standard Metadata */}
      <title>{metaTitle}</title>
      <meta name="description" content={metaDescription} />
      {keywords && <meta name="keywords" content={keywords} />}
      <meta name="robots" content="index, follow" />
      <link rel="canonical" href={metaUrl} />

      {/* Open Graph */}
      <meta property="og:site_name" content={siteName} />
      <meta property="og:locale" content={locale} />
      <meta property="og:type" content={type} />
      <meta property="og:title" content={metaTitle} />
      <meta property="og:description" content={metaDescription} />
      <meta property="og:url" content={metaUrl} />
      <meta property="og:image" content={metaImage} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />

      {/* Article Specific Metadata */}
      {type === 'article' && (
        <>
          {publishedTime && <meta property="article:published_time" content={publishedTime} />}
          {modifiedTime && <meta property="article:modified_time" content={modifiedTime} />}
          <meta property="article:author" content={author} />
        </>
      )}

      {/* Twitter Card */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:creator" content="@soyedwin" />
      <meta name="twitter:title" content={metaTitle} />
      <meta name="twitter:description" content={metaDescription} />
      <meta name="twitter:image" content={metaImage} />

      {/* Schema.org JSON-LD */}
      <script type="application/ld+json">
        {JSON.stringify(schemaData)}
      </script>
    </Helmet>
  );
};

export default MetaTags;