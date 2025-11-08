import React from 'react';

export const Insurance: React.FC = () => {
  const insuranceProviders = [
    'Delta Dental', 'Cigna', 'Aetna', 'MetLife', 'United Healthcare', 'Guardian', 'Humana', 'Blue Cross Blue Shield'
  ];

  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Insurance Partners</h2>
          <p className="text-lg text-gray-600">We accept most major dental insurance plans</p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
          {insuranceProviders.map((provider, index) => (
            <div key={index} className="bg-gray-50 rounded-lg p-6 flex items-center justify-center border border-gray-200 hover:border-blue-400 hover:shadow-md transition-all">
              <span className="text-gray-700 font-semibold text-center">{provider}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
