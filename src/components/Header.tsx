import React, { useState, useEffect } from 'react';

interface HeaderProps {
  onBookClick: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onBookClick }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    setIsMobileMenuOpen(false);
  };

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-white shadow-lg py-4' : 'bg-white/10 backdrop-blur-md py-6'}`}>
      <div className="container mx-auto px-4 flex justify-between items-center">
        <div className="text-2xl font-bold">
          <span className={isScrolled ? 'text-gray-900' : 'text-white'}>Pure White Dental</span>
        </div>
        
        <nav className="hidden md:flex items-center gap-8">
          <button onClick={() => scrollToSection('services')} className={`font-semibold transition-colors ${isScrolled ? 'text-gray-700 hover:text-blue-600' : 'text-white hover:text-cyan-300'}`}>Services</button>
          <button onClick={() => scrollToSection('team')} className={`font-semibold transition-colors ${isScrolled ? 'text-gray-700 hover:text-blue-600' : 'text-white hover:text-cyan-300'}`}>Team</button>
          <button onClick={() => scrollToSection('gallery')} className={`font-semibold transition-colors ${isScrolled ? 'text-gray-700 hover:text-blue-600' : 'text-white hover:text-cyan-300'}`}>Gallery</button>
          <button onClick={() => scrollToSection('contact')} className={`font-semibold transition-colors ${isScrolled ? 'text-gray-700 hover:text-blue-600' : 'text-white hover:text-cyan-300'}`}>Contact</button>
          <a href="tel:+13105551234" className={`font-semibold ${isScrolled ? 'text-blue-600' : 'text-white'}`}>(310) 555-1234</a>
          <button onClick={onBookClick} className="px-6 py-2 bg-gradient-to-r from-blue-600 to-cyan-500 text-white rounded-full font-semibold hover:from-blue-700 hover:to-cyan-600 transition-all">
            Book Now
          </button>
        </nav>

        <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="md:hidden">
          <svg className={`w-6 h-6 ${isScrolled ? 'text-gray-900' : 'text-white'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
      </div>

      {isMobileMenuOpen && (
        <div className="md:hidden bg-white shadow-lg mt-4">
          <nav className="flex flex-col p-4 space-y-4">
            <button onClick={() => scrollToSection('services')} className="text-gray-700 hover:text-blue-600 font-semibold text-left">Services</button>
            <button onClick={() => scrollToSection('team')} className="text-gray-700 hover:text-blue-600 font-semibold text-left">Team</button>
            <button onClick={() => scrollToSection('gallery')} className="text-gray-700 hover:text-blue-600 font-semibold text-left">Gallery</button>
            <button onClick={() => scrollToSection('contact')} className="text-gray-700 hover:text-blue-600 font-semibold text-left">Contact</button>
            <a href="tel:+13105551234" className="text-blue-600 font-semibold">(310) 555-1234</a>
            <button onClick={onBookClick} className="px-6 py-2 bg-gradient-to-r from-blue-600 to-cyan-500 text-white rounded-full font-semibold">
              Book Now
            </button>
          </nav>
        </div>
      )}
    </header>
  );
};
