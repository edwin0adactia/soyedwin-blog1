import React from 'react';
import { ArrowRight } from 'lucide-react';

const MinimalFooter = () => {
  return (
    <footer className="bg-white pt-24 pb-12 px-6 md:px-12 border-t border-gray-100">
      <div className="max-w-[1400px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-20">
          <div>
            <h3 className="text-lg font-bold uppercase tracking-widest text-gray-400 mb-6">
              Filosofía
            </h3>
            <p className="text-3xl md:text-4xl font-black leading-tight text-black max-w-2xl">
              De Director a Director. Sin intermediarios. Sin protocolos innecesarios. Solo estrategia y visión compartida.
            </p>
          </div>
          
          <div className="flex flex-col justify-between items-start lg:items-end">
             {/* Signature Area Placeholder */}
             <div className="mb-8">
               <div className="font-handwriting text-4xl md:text-5xl text-black transform -rotate-2 opacity-80" style={{ fontFamily: 'cursive' }}>
                 Edwin Hernández
               </div>
               <div className="h-px w-32 bg-black mt-2"></div>
               <span className="text-xs font-bold uppercase tracking-widest text-gray-400 mt-2 block">
                 Firma
               </span>
             </div>

             <a href="#contacto" className="group flex items-center gap-4 text-xl font-bold text-black uppercase tracking-wider">
               Iniciar Conversación
               <span className="bg-black text-white rounded-full p-2 group-hover:translate-x-2 transition-transform duration-300">
                 <ArrowRight className="w-4 h-4" />
               </span>
             </a>
          </div>
        </div>

        <div className="border-t border-gray-100 pt-8 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-center md:text-left">
            <p className="text-sm font-medium text-gray-500">
              © 2026 Edwin Hernández. <span className="text-gray-300 mx-2">|</span> Todos los derechos reservados.
            </p>
          </div>

          <div className="flex gap-8">
             <a href="#" className="text-xs font-bold uppercase tracking-widest text-gray-400 hover:text-black transition-colors">
               Aviso de Privacidad
             </a>
             <a href="#" className="text-xs font-bold uppercase tracking-widest text-gray-400 hover:text-black transition-colors">
               LinkedIn
             </a>
             <a href="#" className="text-xs font-bold uppercase tracking-widest text-gray-400 hover:text-black transition-colors">
               Contacto
             </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default MinimalFooter;