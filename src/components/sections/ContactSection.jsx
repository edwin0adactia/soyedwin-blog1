import React from 'react';
import { motion } from 'framer-motion';

const ContactSection = () => {
  return (
    <section id="contacto" className="py-20 md:py-32 bg-[#F8F8F8] px-6 md:px-12">
      <div className="max-w-[1400px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="flex flex-col justify-center text-center lg:text-left"
        >
          <span className="block text-xs md:text-sm font-bold tracking-[0.2em] uppercase text-gray-400 mb-6 md:mb-8">
            Contacto Directo
          </span>
          <h2 className="text-3xl md:text-5xl lg:text-6xl font-black tracking-tight text-black leading-tight mb-6 md:mb-8">
            Construyamos la siguiente etapa.<br/>
            <span className="text-gray-400">De Director a Director.</span>
          </h2>
          <p className="text-base md:text-lg text-gray-600 font-light max-w-md mx-auto lg:mx-0 mb-8 md:mb-12">
            Sin intermediarios. Sin protocolos innecesarios. Solo estrategia y visión compartida.
          </p>

          {/* Autograph Image - Updated dimensions */}
          <div className="relative mt-4 flex justify-center lg:justify-start">
            <img 
              src="https://horizons-cdn.hostinger.com/86806457-185f-43e5-bedb-5787f622dc40/990b64ef4361ec2eb047d15f350fe667.png"
              alt="Firma autógrafa"
              className="w-full max-w-[280px] md:max-w-[330px] lg:max-w-[390px] h-auto object-contain opacity-90"
            />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="bg-white p-0 md:p-2 lg:p-4 rounded-xl lg:rounded-none shadow-sm lg:shadow-none flex justify-center w-full min-h-[600px] overflow-hidden"
        >
          <div className="w-full max-w-full overflow-hidden flex justify-center">
            <iframe 
              width="540" 
              height="600" 
              src="https://6592bd8c.sibforms.com/serve/MUIFAC6jibtYxrdyJO50qkIUnlNhQZaiPaqI9HlQeS10CoeXqAdKsDGZ_fePV1JfdK4-SMP4fdFZ9aoA8PEbRCmybxbWd8IRkz5xG3SoIZRG7LqI-gekluaf9HdDYchs8ygdUYpMmXzX8hSID8Y-M_r3vvrVgiYFDeqdejQRZcxxaOujb4r0puqFFEbsvpNWdlQtcyhaoda7roV0Sw==" 
              frameBorder="0" 
              scrolling="no" 
              allowFullScreen 
              style={{ 
                display: 'block', 
                marginLeft: 'auto', 
                marginRight: 'auto', 
                maxWidth: '100%', 
                minHeight: '600px',
                border: 'none'
              }}
              title="Brevo Contact Form"
            ></iframe>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ContactSection;