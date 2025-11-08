import React from 'react';

interface TeamCardProps {
  name: string;
  role: string;
  credentials: string;
  specialty: string;
  image: string;
  onBook: () => void;
}

export const TeamCard: React.FC<TeamCardProps> = ({ 
  name, role, credentials, specialty, image, onBook 
}) => {
  return (
    <div className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300">
      <div className="relative h-64 overflow-hidden">
        <img src={image} alt={name} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-blue-900/50 to-transparent"></div>
      </div>
      <div className="p-6">
        <h3 className="text-xl font-bold text-gray-900 mb-1">{name}</h3>
        <p className="text-blue-600 font-semibold mb-2">{role}</p>
        <p className="text-gray-600 text-sm mb-2">{credentials}</p>
        <p className="text-gray-700 text-sm mb-4"><span className="font-semibold">Specialty:</span> {specialty}</p>
        <button onClick={onBook} className="w-full bg-blue-600 text-white py-2 rounded-lg font-semibold hover:bg-blue-700 transition-colors">
          Book with {name.split(' ')[0]}
        </button>
      </div>
    </div>
  );
};
