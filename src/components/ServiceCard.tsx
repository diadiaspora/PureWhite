import React from 'react';

interface ServiceCardProps {
  title: string;
  description: string;
  price: string;
  duration: string;
  image: string;
  onBook: () => void;
}

export const ServiceCard: React.FC<ServiceCardProps> = ({ 
  title, description, price, duration, image, onBook 
}) => {
  return (
    <div className="group bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2">
      <div className="relative h-48 overflow-hidden bg-gradient-to-br from-blue-50 to-cyan-50">
        <img src={image} alt={title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
      </div>
      <div className="p-6">
        <h3 className="text-xl font-bold text-gray-900 mb-2">{title}</h3>
        <p className="text-gray-600 text-sm mb-4 line-clamp-2">{description}</p>
        <div className="flex justify-between items-center mb-4">
          <span className="text-blue-600 font-semibold text-lg">{price}</span>
          <span className="text-gray-500 text-sm">{duration}</span>
        </div>
        <button onClick={onBook} className="w-full bg-gradient-to-r from-blue-600 to-cyan-500 text-white py-3 rounded-lg font-semibold hover:from-blue-700 hover:to-cyan-600 transition-all">
          Book Now
        </button>
      </div>
    </div>
  );
};
