
/**
 * Meta Tag Injector for Server-Side Rendering
 * Injects Open Graph and Twitter Card meta tags into HTML
 */

/**
 * Escape HTML special characters to prevent XSS
 * @param {string} str - String to escape
 * @returns {string} - Escaped string
 */
const escapeHtml = (str) => {
  if (!str) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
};

/**
 * Generate Open Graph image URL (optimized for 1200x630)
 * @param {string} imageUrl - Original image URL
 * @returns {string} - Optimized image URL
 */
const generateOGImage = (imageUrl) => {
  if (!imageUrl) {
    return 'https://soyedwin.com/eh-monogram.png';
  }
  
  // For Unsplash images, add optimization parameters
  if (imageUrl.includes('unsplash.com')) {
    return `${imageUrl}?auto=format&fit=crop&w=1200&h=630&q=80`;
  }
  
  return imageUrl;
};

/**
 * Generate meta description (max 160 characters)
 * @param {string} description - Original description
 * @returns {string} - Truncated description
 */
const generateMetaDescription = (description) => {
  if (!description) return '';
  
  // Remove HTML tags if present
  const cleanDesc = description.replace(/<[^>]*>?/gm, '');
  
  if (cleanDesc.length <= 160) {
    return cleanDesc;
  }
  
  return `${cleanDesc.substring(0, 157)}...`;
};

/**
 * Generate Open Graph meta tags for an article
 * @param {Object} article - Article object
 * @param {string} baseURL - Base URL of the website
 * @returns {string} - HTML string with meta tags
 */
export const generateArticleMetaTags = (article, baseURL = 'https://soyedwin.com') => {
  if (!article) {
    console.error('❌ generateArticleMetaTags: No article provided');
    return generateDefaultMetaTags(baseURL);
  }

  const title = escapeHtml(article.title || 'Edwin Hernández | Dinero en Blanco y Negro');
  const fullTitle = escapeHtml(`${article.title} | Edwin Hernández`);
  const description = escapeHtml(
    generateMetaDescription(article.excerpt || article.metaDescription || article.description || '')
  );
  const url = `${baseURL}/cronicas/${article.slug}`;
  const image = generateOGImage(article.image);
  const author = escapeHtml(article.author || 'Edwin Hernández Lucatero');
  const publishedTime = article.published_time || article.date || '';
  const keywords = article.keywords ? article.keywords.join(', ') : '';

  return `
    <!-- Primary Meta Tags (Server-Injected) -->
    <title>${fullTitle}</title>
    <meta name="title" content="${fullTitle}">
    <meta name="description" content="${description}">
    ${keywords ? `<meta name="keywords" content="${escapeHtml(keywords)}">` : ''}
    <link rel="canonical" href="${url}">
    <meta name="robots" content="index, follow">
    <meta name="author" content="${author}">

    <!-- Open Graph / Facebook Meta Tags (Server-Injected) -->
    <meta property="og:type" content="article">
    <meta property="og:url" content="${url}">
    <meta property="og:title" content="${title}">
    <meta property="og:description" content="${description}">
    <meta property="og:image" content="${image}">
    <meta property="og:image:width" content="1200">
    <meta property="og:image:height" content="630">
    <meta property="og:image:secure_url" content="${image}">
    <meta property="og:image:type" content="image/jpeg">
    <meta property="og:site_name" content="Edwin Hernández | Dinero en Blanco y Negro">
    <meta property="og:locale" content="es_MX">

    <!-- Article Specific Open Graph Tags (Server-Injected) -->
    ${publishedTime ? `<meta property="article:published_time" content="${publishedTime}">` : ''}
    <meta property="article:author" content="${author}">

    <!-- Twitter Card Meta Tags (Server-Injected) -->
    <meta name="twitter:card" content="summary_large_image">
    <meta name="twitter:url" content="${url}">
    <meta name="twitter:title" content="${title}">
    <meta name="twitter:description" content="${description}">
    <meta name="twitter:image" content="${image}">
    <meta name="twitter:creator" content="@edwinhernandez">
    <meta name="twitter:site" content="@edwinhernandez">
  `;
};

/**
 * Generate default meta tags for non-article pages
 * @param {string} baseURL - Base URL of the website
 * @returns {string} - HTML string with default meta tags
 */
export const generateDefaultMetaTags = (baseURL = 'https://soyedwin.com') => {
  const title = 'Edwin Hernández | Dinero en Blanco y Negro';
  const description = 'Análisis financiero y estratégico con criterio independiente. Descubre insights sobre finanzas, inversión, seguros y gestión patrimonial.';
  const image = `${baseURL}/eh-monogram.png`;

  return `
    <!-- Primary Meta Tags (Server-Injected) -->
    <title>${title}</title>
    <meta name="title" content="${title}">
    <meta name="description" content="${description}">
    <link rel="canonical" href="${baseURL}">
    <meta name="robots" content="index, follow">

    <!-- Open Graph / Facebook Meta Tags (Server-Injected) -->
    <meta property="og:type" content="website">
    <meta property="og:url" content="${baseURL}">
    <meta property="og:title" content="${title}">
    <meta property="og:description" content="${description}">
    <meta property="og:image" content="${image}">
    <meta property="og:image:width" content="1200">
    <meta property="og:image:height" content="630">
    <meta property="og:site_name" content="Edwin Hernández | Dinero en Blanco y Negro">
    <meta property="og:locale" content="es_MX">

    <!-- Twitter Card Meta Tags (Server-Injected) -->
    <meta name="twitter:card" content="summary_large_image">
    <meta name="twitter:url" content="${baseURL}">
    <meta name="twitter:title" content="${title}">
    <meta name="twitter:description" content="${description}">
    <meta name="twitter:image" content="${image}">
    <meta name="twitter:creator" content="@edwinhernandez">
    <meta name="twitter:site" content="@edwinhernandez">
  `;
};

/**
 * Inject meta tags into HTML
 * @param {string} html - Original HTML content
 * @param {string} metaTags - Meta tags HTML string to inject
 * @returns {string} - HTML with injected meta tags
 */
export const injectMetaTags = (html, metaTags) => {
  if (!html || !metaTags) {
    console.error('❌ injectMetaTags: Missing html or metaTags');
    return html;
  }

  // Find the closing </head> tag and inject meta tags before it
  const headCloseIndex = html.indexOf('</head>');
  
  if (headCloseIndex === -1) {
    console.error('❌ injectMetaTags: Could not find </head> tag');
    return html;
  }

  // Remove existing meta tags that will be replaced (to avoid duplicates)
  let cleanHtml = html.replace(
    /<!-- Meta tags will be injected here by server -->[\s\S]*?<!-- End server-injected meta tags -->/g,
    ''
  );

  // Inject new meta tags
  const injectedHtml = 
    cleanHtml.slice(0, headCloseIndex) +
    '\n    <!-- Meta tags will be injected here by server -->\n' +
    metaTags +
    '\n    <!-- End server-injected meta tags -->\n' +
    cleanHtml.slice(headCloseIndex);

  return injectedHtml;
};
