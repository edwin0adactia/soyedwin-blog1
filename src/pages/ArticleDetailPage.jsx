
import React, { useEffect, useMemo } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import DynamicMetaTags from '@/components/DynamicMetaTags';
import { motion } from 'framer-motion';
import { ArrowLeft, Calendar, Clock, Share2, Twitter, Facebook, Linkedin, ChevronRight } from 'lucide-react';
import MinimalHeader from '@/components/MinimalHeader';
import Footer from '@/components/Footer';
import { articles } from '@/data/articles';
import { generateOpenGraphMetadata, validateOpenGraphMetadata } from '@/lib/metadataHelpers';
import ArticlePreviewCard from '@/components/ArticlePreviewCard';
import BrevoNewsletterSection from '@/components/BrevoNewsletterSection';
import { useToast } from '@/hooks/use-toast';

const ArticleDetailPage = () => {
  const { articleId } = useParams();
  const navigate = useNavigate();
  const { toast } = useToast();
  
  console.log('🚀 ArticleDetailPage rendered with articleId:', articleId);
  
  // Find article by ID or Slug - using useMemo to prevent recalculation
  const article = useMemo(() => {
    const found = articles.find(a => a.id.toString() === articleId || a.slug === articleId);
    console.log('🔍 Article search result:', {
      searchingFor: articleId,
      found: !!found,
      articleTitle: found?.title,
      articleSlug: found?.slug
    });
    return found;
  }, [articleId]);

  // Generate dynamic Open Graph metadata BEFORE render (not in useEffect)
  // Use window.location.origin if available, otherwise fallback to production URL
  const baseURL = typeof window !== 'undefined' ? window.location.origin : 'https://soyedwin.com';
  
  const ogMetadata = useMemo(() => {
    if (!article) {
      console.warn('⚠️ No article found, skipping metadata generation');
      return null;
    }
    
    try {
      console.log('🏗️ Generating Open Graph metadata for article...');
      const metadata = generateOpenGraphMetadata(article, baseURL);
      
      if (metadata) {
        console.log('📊 Generated Open Graph Metadata:', {
          title: metadata.title,
          description: metadata.description?.substring(0, 100) + '...',
          url: metadata.url,
          image: metadata.image,
          author: metadata.author,
          slug: article.slug
        });
        
        // Validate the generated metadata
        const isValid = validateOpenGraphMetadata(metadata);
        console.log('✅ Metadata validation result:', isValid ? 'PASS' : 'FAIL');
        
        return metadata;
      } else {
        console.error('❌ generateOpenGraphMetadata returned null');
        return null;
      }
    } catch (error) {
      console.error('❌ Error generating Open Graph metadata:', error);
      // Return fallback metadata to prevent page break
      return {
        title: article.title || 'Edwin Hernández | Dinero en Blanco y Negro',
        description: article.description || article.excerpt || 'Análisis financiero y estratégico.',
        url: `${baseURL}/cronicas/${article.slug || article.id}`,
        image: article.image || 'https://soyedwin.com/eh-monogram.png',
        author: article.author || 'Edwin Hernández Lucatero',
        keywords: article.keywords || [],
        publishedTime: article.published_time || article.date || ''
      };
    }
  }, [article, baseURL]);

  // Filter related articles by category (excluding current one), limited to 3
  const relatedArticles = useMemo(() => {
    if (!article) return [];
    
    const related = articles
      .filter(a => a.category === article.category && a.id !== article.id)
      .slice(0, 3);
    
    console.log('📚 Found related articles:', related.length);
    return related;
  }, [article]);

  // Scroll to top when article changes
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [articleId]);

  // Handle article not found
  if (!article) {
    console.error('❌ Article not found for ID/slug:', articleId);
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 font-sans">
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-4">Artículo no encontrado</h2>
          <button 
            onClick={() => navigate('/cronicas')}
            className="text-black font-bold uppercase tracking-widest text-sm hover:underline underline-offset-4"
          >
            Volver a Crónicas
          </button>
        </div>
      </div>
    );
  }

  const shareUrl = ogMetadata?.url || `${baseURL}/cronicas/${article.slug}`;

  const handleCopyLink = () => {
    try {
      navigator.clipboard.writeText(shareUrl);
      toast({
        title: "Enlace copiado",
        description: "El enlace al artículo ha sido copiado al portapapeles.",
      });
    } catch (error) {
      console.error('Error copying to clipboard:', error);
      toast({
        title: "Error",
        description: "No se pudo copiar el enlace. Intenta de nuevo.",
        variant: "destructive"
      });
    }
  };

  const shareLinks = {
    twitter: `https://twitter.com/intent/tweet?url=${encodeURIComponent(shareUrl)}&text=${encodeURIComponent(article.title)}`,
    facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`,
    linkedin: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareUrl)}`
  };

  return (
    <>
      {/* CRITICAL: Inject Open Graph metadata BEFORE any page content */}
      {ogMetadata && (
        <DynamicMetaTags 
          title={ogMetadata.title}
          description={ogMetadata.description}
          url={ogMetadata.url}
          image={ogMetadata.image}
          author={ogMetadata.author}
          keywords={ogMetadata.keywords}
          publishedTime={ogMetadata.publishedTime}
        />
      )}

      <div className="min-h-screen bg-white flex flex-col font-sans">
        <MinimalHeader />

        <main className="flex-grow pt-24 pb-20">
          <article className="max-w-4xl mx-auto px-6 md:px-8">
            
            {/* Breadcrumb Navigation */}
            <nav className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-gray-400 mb-8">
              <Link to="/cronicas" className="hover:text-black transition-colors">Blog</Link>
              <ChevronRight className="w-3 h-3" />
              <span className="text-black">Artículo</span>
            </nav>

            {/* Back Navigation */}
            <motion.button
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              onClick={() => navigate('/cronicas')}
              className="group flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-gray-500 hover:text-black transition-colors mb-12"
            >
              <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
              <span>Volver</span>
            </motion.button>

            {/* Article Header */}
            <header className="mb-16 border-b border-gray-200 pb-12">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
              >
                <div className="flex flex-wrap items-center gap-4 mb-8">
                  <span className="bg-black text-white text-xs font-bold px-3 py-1 uppercase tracking-widest rounded-sm">
                    {article.category}
                  </span>
                  <div className="flex items-center gap-4 text-xs font-medium text-gray-500 uppercase tracking-wider">
                    <div className="flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5" />
                      <span>{article.date}</span>
                    </div>
                    <span>•</span>
                    <div className="flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5" />
                      <span>{article.readTime || '5 minutos'}</span>
                    </div>
                  </div>
                </div>

                <h1 className="text-3xl md:text-5xl lg:text-6xl font-black text-black leading-tight mb-6 uppercase tracking-tight">
                  {article.title}
                </h1>

                {article.subtitle && (
                  <h2 className="text-xl md:text-2xl text-gray-500 font-light mb-10">
                    {article.subtitle}
                  </h2>
                )}

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 pt-6 border-t border-gray-100">
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 bg-gray-100 border border-gray-200 rounded-full overflow-hidden flex items-center justify-center font-bold text-gray-600">
                      EH
                    </div>
                    <div>
                      <p className="text-sm font-bold text-black uppercase tracking-wide">{article.author}</p>
                      <p className="text-xs text-gray-500 mt-0.5">Autor / Estratega</p>
                    </div>
                  </div>
                  
                  {/* Share Buttons */}
                  <div className="flex items-center gap-3">
                    <span className="text-xs font-bold uppercase tracking-widest text-gray-400 mr-1">Compartir:</span>
                    <a href={shareLinks.twitter} target="_blank" rel="noopener noreferrer" className="p-2.5 bg-gray-50 border border-gray-200 hover:bg-black hover:text-white rounded-full transition-colors text-gray-600 shadow-sm" title="Compartir en Twitter">
                      <Twitter className="w-4 h-4" />
                    </a>
                    <a href={shareLinks.facebook} target="_blank" rel="noopener noreferrer" className="p-2.5 bg-gray-50 border border-gray-200 hover:bg-black hover:text-white rounded-full transition-colors text-gray-600 shadow-sm" title="Compartir en Facebook">
                      <Facebook className="w-4 h-4" />
                    </a>
                    <a href={shareLinks.linkedin} target="_blank" rel="noopener noreferrer" className="p-2.5 bg-gray-50 border border-gray-200 hover:bg-black hover:text-white rounded-full transition-colors text-gray-600 shadow-sm" title="Compartir en LinkedIn">
                      <Linkedin className="w-4 h-4" />
                    </a>
                    <button onClick={handleCopyLink} className="p-2.5 bg-gray-50 border border-gray-200 hover:bg-black hover:text-white rounded-full transition-colors text-gray-600 shadow-sm" title="Copiar enlace">
                      <Share2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </motion.div>
            </header>

            {/* Article Content */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2, duration: 0.8 }}
              className="prose prose-lg max-w-3xl mx-auto prose-headings:font-black prose-headings:text-black prose-p:text-gray-700 prose-p:leading-relaxed prose-strong:text-black prose-strong:font-bold"
              dangerouslySetInnerHTML={{ __html: article.content }}
            />
          </article>
        </main>

        {/* Related Articles Section */}
        {relatedArticles.length > 0 && (
          <section className="py-20 bg-gray-50 border-t border-gray-200">
            <div className="max-w-[1400px] mx-auto px-6 md:px-8 lg:px-12">
              <div className="mb-12 text-center md:text-left">
                <span className="block text-xs font-bold tracking-[0.2em] uppercase text-gray-400 mb-2">
                  Sigue Leyendo
                </span>
                <h3 className="text-3xl font-black uppercase tracking-tighter text-black">
                  Más de {article.category}
                </h3>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {relatedArticles.map((relArticle, index) => (
                  <ArticlePreviewCard key={relArticle.id} article={relArticle} index={index} />
                ))}
              </div>
            </div>
          </section>
        )}
        
        {/* Newsletter Section */}
        <BrevoNewsletterSection />

        <Footer />
      </div>
    </>
  );
};

export default ArticleDetailPage;
