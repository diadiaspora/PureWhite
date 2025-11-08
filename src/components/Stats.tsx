import React from 'react';

export const Stats: React.FC = () => {
  const stats = [
    { number: '15+', label: 'Years Experience' },
    { number: '10,000+', label: 'Happy Patients' },
    { number: '50+', label: 'Awards Won' },
    { number: '4.9', label: 'Average Rating' },
  ];

  return (
    <section className="py-20 bg-gradient-to-r from-blue-600 to-cyan-500">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <div className="text-5xl md:text-6xl font-bold text-white mb-2">{stat.number}</div>
              <div className="text-lg text-white/90">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
