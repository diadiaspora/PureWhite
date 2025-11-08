import React from 'react';

interface HeroProps {
  onBookClick: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onBookClick }) => {
  const scrollToServices = () => {
    document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="relative h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0">
        <img 
          src="https://d64gsuwffb70l.cloudfront.net/690f4f7e059df44ddd21c456_1762611133129_79889e9a.webp" 
          alt="Pure White Dental Office" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-blue-900/80 to-cyan-900/60"></div>
      </div>
      
      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        <div className="backdrop-blur-md bg-white/10 rounded-3xl p-12 border border-white/20 shadow-2xl">
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
            Your Perfect Smile<br />Starts Here
          </h1>
          <p className="text-xl md:text-2xl text-white/90 mb-8">
            Experience world-class dental care with cutting-edge technology and compassionate professionals
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button onClick={onBookClick} className="px-8 py-4 bg-gradient-to-r from-blue-600 to-cyan-500 text-white rounded-full font-bold text-lg hover:from-blue-700 hover:to-cyan-600 transition-all transform hover:scale-105 shadow-lg">
              Book Appointment
            </button>
            <button onClick={scrollToServices} className="px-8 py-4 bg-white/20 backdrop-blur-sm text-white rounded-full font-bold text-lg hover:bg-white/30 transition-all border-2 border-white/50">
              Our Services
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
