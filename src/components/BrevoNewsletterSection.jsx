
import React, { useState } from 'react';
import { motion } from 'framer-motion';

const BrevoNewsletterSection = () => {
  const [iframeError, setIframeError] = useState(false);

  const handleIframeError = () => {
    console.warn('⚠️ Brevo newsletter iframe failed to load - this is non-critical and does not affect page functionality');
    setIframeError(true);
  };

  return (
    <section id="newsletter-section" className="py-12 px-4 bg-white flex flex-col items-center justify-center font-sans text-center">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="w-full max-w-3xl mx-auto flex flex-col items-center"
      >
        <h2 className="text-3xl md:text-4xl font-black text-black mb-4 uppercase tracking-tight">
          Únete a la Conversación
        </h2>
        <p className="text-gray-500 mb-6 font-light max-w-md mx-auto">
          Criterio independiente para blindar tu visión estratégica
        </p>
        
        <div className="w-full flex justify-center overflow-visible py-2">
          {!iframeError ? (
            <iframe 
              width="540" 
              height="305" 
              src="https://6592bd8c.sibforms.com/serve/MUIFAMzGkFVN6V_2D9mRRg_h8CBLfXQx5wMIYyxv9NZ6Ll-p5xSHoFDqv-dw_JOuai-lAMrQGeh7VUm_1Kv4kAOvsCWgI6Xo0CD1vrf8-ElW7c90nSDEIjGTVtME67hQ4VAnwYjtDUevLxlhPJtjz8_YDBpHPgAWgors56RWd4ERsZyqQ1jlKx0Y_PpBeoJdu8Ne0638T5KZ0IN-mA==" 
              frameBorder="0" 
              scrolling="auto" 
              allowFullScreen 
              onError={handleIframeError}
              style={{ display: 'block', marginLeft: 'auto', marginRight: 'auto', maxWidth: '100%', minHeight: '400px' }}
              title="Brevo Newsletter Form"
            />
          ) : (
            <div className="text-gray-400 text-sm">
              El formulario de suscripción no está disponible en este momento.
            </div>
          )}
        </div>
      </motion.div>
    </section>
  );
};

export default BrevoNewsletterSection;
