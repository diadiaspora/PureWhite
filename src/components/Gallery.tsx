import React from 'react';

export const Gallery: React.FC = () => {
  const images = [
    'https://d64gsuwffb70l.cloudfront.net/690f4f7e059df44ddd21c456_1762611135114_e82b33cc.webp',
    'https://d64gsuwffb70l.cloudfront.net/690f4f7e059df44ddd21c456_1762611138168_83109f7f.webp',
    'https://d64gsuwffb70l.cloudfront.net/690f4f7e059df44ddd21c456_1762611140980_397dee7d.webp',
    'https://d64gsuwffb70l.cloudfront.net/690f4f7e059df44ddd21c456_1762611142935_a2798f7f.webp',
    'https://d64gsuwffb70l.cloudfront.net/690f4f7e059df44ddd21c456_1762611144770_40587549.webp',
    'https://d64gsuwffb70l.cloudfront.net/690f4f7e059df44ddd21c456_1762611147701_38ec4844.webp',
  ];

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Smile Gallery</h2>
          <p className="text-xl text-gray-600">See the transformations we've created</p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {images.map((img, index) => (
            <div key={index} className="relative overflow-hidden rounded-xl aspect-square group cursor-pointer">
              <img src={img} alt={`Gallery ${index + 1}`} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
              <div className="absolute inset-0 bg-blue-600/0 group-hover:bg-blue-600/20 transition-colors"></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
