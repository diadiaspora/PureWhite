import React, { useState } from 'react';
import { Header } from './Header';
import { Hero } from './Hero';
import { Services } from './Services';
import { Stats } from './Stats';
import { Team } from './Team';
import { Testimonials } from './Testimonials';
import { Gallery } from './Gallery';
import { Insurance } from './Insurance';
import { FAQ } from './FAQ';
import { Contact } from './Contact';
import { Footer } from './Footer';
import { BookingModal } from './BookingModal';

const AppLayout: React.FC = () => {
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);
  const [selectedService, setSelectedService] = useState<string>('');

  const handleBookService = (serviceName: string) => {
    setSelectedService(serviceName);
    setIsBookingModalOpen(true);
  };

  const handleBookClick = () => {
    setSelectedService('');
    setIsBookingModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-white">
      <Header onBookClick={handleBookClick} />
      <Hero onBookClick={handleBookClick} />
      <Services onBookService={handleBookService} />
      <Stats />
      <Team onBookWithDoctor={handleBookService} />
      <Testimonials />
      <Gallery />
      <Insurance />
      <FAQ />
      <Contact />
      <Footer />
      <BookingModal 
        isOpen={isBookingModalOpen} 
        onClose={() => setIsBookingModalOpen(false)} 
        serviceName={selectedService}
      />
    </div>
  );
};

export default AppLayout;
