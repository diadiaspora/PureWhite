import React from 'react';
import { ServiceCard } from './ServiceCard';

interface ServicesProps {
  onBookService: (serviceName: string) => void;
}

export const Services: React.FC<ServicesProps> = ({ onBookService }) => {
  const services = [
    { title: 'Teeth Whitening', description: 'Professional whitening for a brighter, more confident smile', price: 'From $299', duration: '60 min', image: 'https://d64gsuwffb70l.cloudfront.net/690f4f7e059df44ddd21c456_1762611147701_38ec4844.webp' },
    { title: 'Dental Veneers', description: 'Transform your smile with custom porcelain veneers', price: 'From $1,200', duration: '2 visits', image: 'https://d64gsuwffb70l.cloudfront.net/690f4f7e059df44ddd21c456_1762611138168_83109f7f.webp' },
    { title: 'Dental Implants', description: 'Permanent solution for missing teeth with natural results', price: 'From $2,500', duration: '3-6 months', image: 'https://d64gsuwffb70l.cloudfront.net/690f4f7e059df44ddd21c456_1762611140980_397dee7d.webp' },
    { title: 'Invisalign', description: 'Clear aligners for discreet orthodontic treatment', price: 'From $3,500', duration: '12-18 months', image: 'https://d64gsuwffb70l.cloudfront.net/690f4f7e059df44ddd21c456_1762611142935_a2798f7f.webp' },
    { title: 'Dental Cleaning', description: 'Regular cleanings for optimal oral health', price: 'From $120', duration: '45 min', image: 'https://d64gsuwffb70l.cloudfront.net/690f4f7e059df44ddd21c456_1762611144770_40587549.webp' },
    { title: 'Dental Crowns', description: 'Restore damaged teeth with durable ceramic crowns', price: 'From $1,000', duration: '2 visits', image: 'https://d64gsuwffb70l.cloudfront.net/690f4f7e059df44ddd21c456_1762611153265_5a241525.webp' },
    { title: 'Root Canal', description: 'Save infected teeth with gentle root canal therapy', price: 'From $800', duration: '90 min', image: 'https://d64gsuwffb70l.cloudfront.net/690f4f7e059df44ddd21c456_1762611157367_cb9afb97.webp' },
    { title: 'Dental Bridges', description: 'Replace missing teeth with fixed bridge solutions', price: 'From $1,500', duration: '2-3 visits', image: 'https://d64gsuwffb70l.cloudfront.net/690f4f7e059df44ddd21c456_1762611158891_02dea4a7.webp' },
  ];

  return (
    <section id="services" className="py-20 bg-gradient-to-b from-gray-50 to-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Our Services</h2>
          <p className="text-xl text-gray-600">Comprehensive dental care tailored to your needs</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <ServiceCard key={index} {...service} onBook={() => onBookService(service.title)} />
          ))}
        </div>
      </div>
    </section>
  );
};
