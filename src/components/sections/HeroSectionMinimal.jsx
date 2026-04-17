import React from 'react';
import { motion } from 'framer-motion';

const HeroSectionMinimal = () => {
  return (
    <section id="home" className="min-h-screen flex items-center relative overflow-hidden bg-white">
      {/* Subtle Texture Background */}
      <div className="absolute inset-0 z-0 opacity-[0.03] pointer-events-none">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] mix-blend-multiply"></div>
      </div>
      
      {/* Gradient Overlay for depth */}
      <div className="absolute inset-0 bg-gradient-to-br from-white via-white/80 to-gray-50/50 z-0 pointer-events-none" />

      <div className="relative z-10 max-w-[1400px] mx-auto px-6 md:px-8 lg:px-12 w-full pt-28 pb-16 lg:pt-20 lg:pb-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          
          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="order-2 lg:order-1 text-center lg:text-left"
          >
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-black leading-[0.9] tracking-tighter mb-6 lg:mb-8 text-black">
              DINERO EN<br />
              BLANCO Y<br />
              NEGRO
            </h1>
            
            <div className="h-1 w-16 lg:w-24 bg-black mb-6 lg:mb-8 mx-auto lg:mx-0"></div>
            
            <p className="text-base sm:text-lg md:text-xl lg:text-2xl text-black font-medium max-w-xl mx-auto lg:mx-0 leading-relaxed mb-10">
              Una exploración sobre la historia, la realidad de las empresas y el peso del criterio en las decisiones financieras. Sin filtros y sin agendas comerciales.
            </p>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.6 }}
              className="flex flex-col gap-6"
            >
              <div className="flex justify-center lg:justify-start">
                <button
                  onClick={() => document.getElementById('newsletter-section')?.scrollIntoView({ behavior: 'smooth' })}
                  className="w-full sm:w-auto px-10 py-4 bg-black text-white font-bold uppercase tracking-widest text-sm hover:bg-gray-800 shadow-lg hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 rounded-sm"
                >
                  QUIERO SUSCRIBIRME AL BOLETÍN
                </button>
              </div>
              
              <div className="flex justify-center lg:justify-start">
                <button 
                  onClick={() => document.getElementById('cronicas')?.scrollIntoView({ behavior: 'smooth' })}
                  className="text-xs font-bold uppercase tracking-widest text-gray-500 hover:text-black transition-colors underline underline-offset-4"
                >
                  O lee las crónicas publicadas
                </button>
              </div>
            </motion.div>
          </motion.div>

          {/* Image Content - Framed Portrait Only */}
          <motion.div
             initial={{ opacity: 0, scale: 0.95 }}
             animate={{ opacity: 1, scale: 1 }}
             transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
             className="order-1 lg:order-2 flex justify-center lg:justify-end px-4 sm:px-0"
          >
            {/* Elegant Frame Container */}
            <div className="relative p-2 sm:p-3 md:p-4 bg-white rounded-xl sm:rounded-2xl shadow-2xl border border-gray-100 max-w-xs sm:max-w-md w-full rotate-1 hover:rotate-0 transition-transform duration-500 ease-out">
              <div className="relative overflow-hidden rounded-lg sm:rounded-xl bg-gray-50 aspect-[4/5]">
                <img 
                  src="https://horizons-cdn.hostinger.com/86806457-185f-43e5-bedb-5787f622dc40/9ed89068185e4afa78bcea9a23d8c19d.png" 
                  alt="Edwin Hernández, professional portrait" 
                  className="w-full h-full object-cover object-top hover:scale-105 transition-transform duration-700"
                />
                
                {/* Subtle shine effect overlay */}
                <div className="absolute inset-0 bg-gradient-to-tr from-black/5 via-transparent to-white/10 pointer-events-none" />
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default HeroSectionMinimal;