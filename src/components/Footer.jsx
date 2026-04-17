import React from 'react';
import { Linkedin, Instagram } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const navLinks = [
    { name: 'Inicio', href: '/' },
    { name: 'Crónicas', href: '/cronicas' },
    { name: 'Trayectoria', href: '#trayectoria' },
    { name: 'Contacto', href: '#contacto' },
    { name: 'Aviso de Privacidad', href: '/privacidad' },
  ];

  return (
    <footer className="bg-white border-t border-gray-100 pt-16 pb-12 font-sans">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 items-start mb-16">
          
          {/* Left Section: Name & Socials */}
          <div className="flex flex-col items-center md:items-start space-y-6">
            <h3 className="text-2xl font-bold tracking-tight text-black text-center md:text-left">
              Edwin Hernández
            </h3>
            <div className="flex items-center gap-4">
              <a 
                href="https://www.linkedin.com/in/edwin-hernandez-l/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="p-2 rounded-full bg-gray-50 text-gray-600 hover:bg-black hover:text-white transition-all duration-300"
                aria-label="LinkedIn"
              >
                <Linkedin size={20} strokeWidth={1.5} />
              </a>
              <a 
                href="https://www.instagram.com/edwin.adactia/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="p-2 rounded-full bg-gray-50 text-gray-600 hover:bg-black hover:text-white transition-all duration-300"
                aria-label="Instagram"
              >
                <Instagram size={20} strokeWidth={1.5} />
              </a>
            </div>
          </div>

          {/* Center Section: Tagline & Logos */}
          <div className="flex flex-col items-center text-center space-y-8">
            <p className="text-gray-500 font-medium text-sm leading-relaxed max-w-sm">
              Criterio en Blanco y Negro.<br />
              <span className="text-gray-400 font-normal">Sin filtros, sin agendas, solo fundamentos.</span>
            </p>
            
            <div className="flex items-center justify-center gap-8 opacity-80 hover:opacity-100 transition-opacity duration-300">
              <a 
                href="https://adactia.mx" 
                target="_blank" 
                rel="noopener noreferrer"
                className="group transition-transform hover:scale-105"
              >
                <img 
                  src="https://horizons-cdn.hostinger.com/86806457-185f-43e5-bedb-5787f622dc40/652f9c997b88c1f194cd93af4034a812.png" 
                  alt="Adactia" 
                  className="h-8 w-auto object-contain grayscale group-hover:grayscale-0 transition-all duration-500"
                />
              </a>
              <span className="h-5 w-px bg-gray-200"></span>
              <a 
                href="https://heza.com.mx" 
                target="_blank" 
                rel="noopener noreferrer"
                className="group transition-transform hover:scale-105"
              >
                <img 
                  src="https://horizons-cdn.hostinger.com/86806457-185f-43e5-bedb-5787f622dc40/a657ce44dfd19f9d4a9d2a7eb85d4a03.png" 
                  alt="HEZA" 
                  className="h-8 w-auto object-contain grayscale group-hover:grayscale-0 transition-all duration-500"
                />
              </a>
            </div>
          </div>

          {/* Right Section: Navigation */}
          <div className="flex flex-col items-center md:items-end space-y-6">
            <nav className="flex flex-col md:flex-row flex-wrap justify-center md:justify-end gap-4 md:gap-8 text-center md:text-right">
              {navLinks.map((link) => (
                <a 
                  key={link.name}
                  href={link.href}
                  className="text-sm font-medium text-gray-500 hover:text-black transition-colors uppercase tracking-wider"
                >
                  {link.name}
                </a>
              ))}
            </nav>
            <div className="pt-4 md:pt-0">
                <p className="text-xs text-gray-300 text-center md:text-right">
                © {currentYear} Todos los derechos reservados.
                </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;