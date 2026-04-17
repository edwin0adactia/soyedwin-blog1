
/* eslint-disable no-undef */
/* global process */

import express from 'express';
import compression from 'compression';
import helmet from 'helmet';
import path from 'path';
import { fileURLToPath } from 'url';
import fs from 'fs';
import { getArticleBySlug, validateArticleMetadata } from './src/server/articleResolver.js';
import { generateArticleMetaTags, generateDefaultMetaTags, injectMetaTags } from './src/server/metaTagInjector.js';

// ES module compatibility
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 5000;
const NODE_ENV = process.env.NODE_ENV || 'production';
const BASE_URL = process.env.BASE_URL || 'https://soyedwin.com';

// Security headers with Helmet
app.use(helmet({
  contentSecurityPolicy: false, // Disable CSP for now to avoid breaking the app
  crossOriginEmbedderPolicy: false
}));

// Enable compression
app.use(compression());

// Serve static files from the Vite build output
app.use(express.static(path.join(__dirname, 'dist'), {
  maxAge: '1y',
  etag: true
}));

// Cache the index.html template in memory
let indexHtmlTemplate = null;

const loadIndexHtml = () => {
  const indexPath = path.join(__dirname, 'dist', 'index.html');
  
  if (!fs.existsSync(indexPath)) {
    console.error('❌ index.html not found. Please run "npm run build" first.');
    process.exit(1);
  }
  
  indexHtmlTemplate = fs.readFileSync(indexPath, 'utf-8');
  console.log('✅ Loaded index.html template');
};

// Load index.html on server start
loadIndexHtml();

/**
 * Serve HTML with injected meta tags
 * @param {Object} req - Express request
 * @param {Object} res - Express response
 * @param {Object|null} article - Article object or null for default meta tags
 */
const serveHtmlWithMetaTags = (req, res, article = null) => {
  try {
    let metaTags;
    
    if (article) {
      // Validate article metadata
      if (!validateArticleMetadata(article)) {
        console.warn(`⚠️ Article metadata incomplete for: ${article.slug}`);
      }
      
      metaTags = generateArticleMetaTags(article, BASE_URL);
      console.log(`✅ Serving article page: ${article.slug}`);
    } else {
      metaTags = generateDefaultMetaTags(BASE_URL);
      console.log('✅ Serving default page');
    }
    
    const html = injectMetaTags(indexHtmlTemplate, metaTags);
    
    // Set caching headers
    res.set({
      'Content-Type': 'text/html; charset=utf-8',
      'Cache-Control': 'public, max-age=3600', // Cache for 1 hour
      'X-Content-Type-Options': 'nosniff'
    });
    
    res.send(html);
  } catch (error) {
    console.error('❌ Error serving HTML:', error);
    res.status(500).send('Internal Server Error');
  }
};

/**
 * Handle article routes: /cronicas/:articleId
 */
app.get('/cronicas/:articleId', (req, res) => {
  const { articleId } = req.params;
  
  console.log(`📄 Request for article: ${articleId}`);
  
  const article = getArticleBySlug(articleId);
  
  if (!article) {
    console.warn(`❌ Article not found: ${articleId}`);
    // Serve 404 with default meta tags
    res.status(404);
    serveHtmlWithMetaTags(req, res, null);
    return;
  }
  
  serveHtmlWithMetaTags(req, res, article);
});

/**
 * Handle all other routes (homepage, privacy, etc.)
 */
app.get('*', (req, res) => {
  console.log(`📄 Request for: ${req.path}`);
  serveHtmlWithMetaTags(req, res, null);
});

/**
 * Error handling middleware
 */
app.use((err, req, res, next) => {
  console.error('❌ Server error:', err);
  res.status(500).send('Internal Server Error');
});

/**
 * Start the server
 */
app.listen(PORT, () => {
  console.log('🚀 Server started successfully!');
  console.log(`📍 Environment: ${NODE_ENV}`);
  console.log(`🌐 Server running at: http://localhost:${PORT}`);
  console.log(`🔗 Base URL: ${BASE_URL}`);
  console.log('✅ Ready to serve Open Graph optimized pages');
});

// Handle graceful shutdown
process.on('SIGTERM', () => {
  console.log('⚠️ SIGTERM received, shutting down gracefully...');
  process.exit(0);
});

process.on('SIGINT', () => {
  console.log('⚠️ SIGINT received, shutting down gracefully...');
  process.exit(0);
});
