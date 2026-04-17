import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate, useLocation } from 'react-router-dom';

const MinimalHeader = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavigation = (itemId) => {
    setIsMobileMenuOpen(false);

    if (itemId === 'cronicas') {
      navigate('/cronicas');
      window.scrollTo(0, 0);
      return;
    }

    if (location.pathname !== '/') {
      navigate('/');
      setTimeout(() => {
        scrollToSection(itemId);
      }, 100);
    } else {
      scrollToSection(itemId);
    }
  };

  const scrollToSection = (sectionId) => {
    if (sectionId === 'home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    
    const element = document.getElementById(sectionId);
    if (element) {
      const offset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  const navItems = [
    { label: 'INICIO', id: 'home' },
    { label: 'CRÓNICAS', id: 'cronicas' },
    { label: 'TRAYECTORIA', id: 'trayectoria' },
    { label: 'CONTACTO', id: 'contacto' }
  ];

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled ? 'bg-white/95 backdrop-blur-md py-3 md:py-4 shadow-sm' : 'bg-transparent py-4 md:py-6'
      }`}
    >
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 flex justify-between items-center">
        {/* Logo */}
        <button 
          onClick={() => handleNavigation('home')}
          className="text-xl md:text-2xl font-black tracking-tighter text-black uppercase relative group"
        >
          Edwin Hernández
          <span className="block h-0.5 bg-black w-0 group-hover:w-full transition-all duration-300"></span>
        </button>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center space-x-8 lg:space-x-12">
          {navItems.map((item) => (
            <button
              key={item.label}
              onClick={() => handleNavigation(item.id)}
              className={`text-[10px] lg:text-xs font-bold transition-colors uppercase tracking-[0.2em] relative group ${
                (location.pathname === '/cronicas' && item.id === 'cronicas') || (location.pathname === '/' && item.id === 'home' && !isScrolled) 
                  ? 'text-black' 
                  : 'text-gray-500 hover:text-black'
              }`}
            >
              {item.label}
              <span className={`absolute -bottom-2 left-0 w-full h-0.5 bg-black transform origin-left transition-transform duration-300 ${
                (location.pathname === '/cronicas' && item.id === 'cronicas') ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
              }`}></span>
            </button>
          ))}
        </nav>

        {/* Mobile Nav Toggle */}
        <button 
          className="md:hidden p-2 text-black z-50 relative focus:outline-none"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label="Menu"
        >
          <div className="w-6 flex flex-col items-end gap-1.5">
            <span className={`h-0.5 bg-black w-full transition-all duration-300 ${isMobileMenuOpen ? 'rotate-45 translate-y-2' : ''}`} />
            <span className={`h-0.5 bg-black w-2/3 transition-all duration-300 ${isMobileMenuOpen ? 'opacity-0' : ''}`} />
            <span className={`h-0.5 bg-black w-full transition-all duration-300 ${isMobileMenuOpen ? '-rotate-45 -translate-y-2' : ''}`} />
          </div>
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 bg-white z-40 flex items-center justify-center md:hidden"
          >
            <nav className="flex flex-col space-y-8 text-center px-6">
              {navItems.map((item) => (
                <button
                  key={item.label}
                  onClick={() => handleNavigation(item.id)}
                  className="text-2xl font-black text-black uppercase tracking-widest hover:text-gray-500 transition-colors"
                >
                  {item.label}
                </button>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default MinimalHeader;