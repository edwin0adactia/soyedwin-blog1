import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const CookieConsentBanner = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Check if user has already accepted cookies
    const consent = localStorage.getItem('cookieConsent');
    if (!consent) {
      // Small delay to not be intrusive immediately on load
      const timer = setTimeout(() => {
        setIsVisible(true);
      }, 1000);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleAccept = () => {
    localStorage.setItem('cookieConsent', 'true');
    setIsVisible(false);
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 50 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="fixed bottom-0 right-0 z-[100] w-full md:w-auto md:max-w-sm p-4 md:p-6 md:bottom-6 md:right-6"
        >
          <div className="bg-white border border-gray-100 shadow-[0_4px_20px_rgba(0,0,0,0.05)] p-6 md:p-8 flex flex-col gap-6">
            <p className="text-sm font-light text-black leading-relaxed tracking-wide">
              Usamos cookies mínimas para entender cómo interactúas con mi contenido. Al continuar, asumo que estás de acuerdo con este intercambio de datos técnico.
            </p>
            
            <div className="flex justify-end">
              <button
                onClick={handleAccept}
                className="bg-black text-white px-6 py-3 text-xs font-bold uppercase tracking-widest hover:bg-gray-800 transition-colors w-full md:w-auto"
              >
                Aceptar
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default CookieConsentBanner;