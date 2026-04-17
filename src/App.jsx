
import React from 'react';
import { Route, Routes, BrowserRouter as Router } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import ScrollToTop from './components/ScrollToTop';
import HomePage from './pages/HomePage';
import CronicasPage from './pages/CronicasPage';
import ArticleDetailPage from './pages/ArticleDetailPage';
import PrivacyPage from './pages/PrivacyPage';
import CookieConsentBanner from './components/CookieConsentBanner';
import { Toaster } from '@/components/ui/toaster';

function App() {
  // Optional: Add onChangeClientState callback for debugging
  const handleHelmetChange = (newState) => {
    console.log('🎩 Helmet state changed:', {
      title: newState.title,
      metaTags: newState.metaTags?.length || 0,
      linkTags: newState.linkTags?.length || 0
    });
  };

  return (
    <HelmetProvider onChangeClientState={handleHelmetChange}>
      <Router>
        <ScrollToTop />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/cronicas" element={<CronicasPage />} />
          <Route path="/cronicas/:articleId" element={<ArticleDetailPage />} />
          <Route path="/privacidad" element={<PrivacyPage />} />
        </Routes>
        <CookieConsentBanner />
        <Toaster />
      </Router>
    </HelmetProvider>
  );
}

export default App;
