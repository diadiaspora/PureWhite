import React, { useState } from 'react';

export const Testimonials: React.FC = () => {
  const [current, setCurrent] = useState(0);
  const testimonials = [
    { name: 'Jennifer Martinez', text: 'Pure White Dental transformed my smile! The veneers look so natural and the team made me feel comfortable throughout.', rating: 5 },
    { name: 'David Thompson', text: 'Best dental experience ever. Dr. Chen is incredibly skilled and the office is state-of-the-art. Highly recommend!', rating: 5 },
    { name: 'Emily Johnson', text: 'I was terrified of dentists, but the team here is so gentle and caring. My Invisalign treatment exceeded expectations.', rating: 5 },
    { name: 'Robert Lee', text: 'Professional, efficient, and painless. The dental implant procedure was smooth and the results are amazing.', rating: 5 },
  ];

  const next = () => setCurrent((current + 1) % testimonials.length);
  const prev = () => setCurrent((current - 1 + testimonials.length) % testimonials.length);

  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">What Our Patients Say</h2>
          <p className="text-xl text-gray-600">Real stories from real patients</p>
        </div>
        <div className="max-w-3xl mx-auto">
          <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12">
            <div className="flex mb-4">
              {[...Array(testimonials[current].rating)].map((_, i) => (
                <svg key={i} className="w-6 h-6 text-yellow-400 fill-current" viewBox="0 0 20 20">
                  <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z"/>
                </svg>
              ))}
            </div>
            <p className="text-xl text-gray-700 mb-6 italic">"{testimonials[current].text}"</p>
            <p className="text-lg font-semibold text-gray-900">{testimonials[current].name}</p>
          </div>
          <div className="flex justify-center gap-4 mt-8">
            <button onClick={prev} className="w-12 h-12 rounded-full bg-blue-600 text-white hover:bg-blue-700 transition-colors flex items-center justify-center">←</button>
            <button onClick={next} className="w-12 h-12 rounded-full bg-blue-600 text-white hover:bg-blue-700 transition-colors flex items-center justify-center">→</button>
          </div>
        </div>
      </div>
    </section>
  );
};
