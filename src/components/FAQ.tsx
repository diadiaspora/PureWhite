import React, { useState } from 'react';

export const FAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    { q: 'Do you accept dental insurance?', a: 'Yes, we accept most major dental insurance plans including Delta Dental, Cigna, Aetna, and more. Contact us to verify your coverage.' },
    { q: 'How often should I visit the dentist?', a: 'We recommend visiting every 6 months for routine cleanings and checkups to maintain optimal oral health.' },
    { q: 'Do you offer emergency dental services?', a: 'Yes, we provide same-day emergency appointments for urgent dental issues. Call us immediately if you have a dental emergency.' },
    { q: 'What payment methods do you accept?', a: 'We accept cash, credit cards, debit cards, and offer flexible financing options through CareCredit.' },
    { q: 'How long does teeth whitening last?', a: 'Professional teeth whitening typically lasts 1-3 years depending on your diet and oral hygiene habits.' },
    { q: 'Is Invisalign right for me?', a: 'Invisalign is suitable for most adults and teens with mild to moderate orthodontic issues. Schedule a consultation to find out.' },
  ];

  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-4 max-w-3xl">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Frequently Asked Questions</h2>
          <p className="text-xl text-gray-600">Get answers to common questions</p>
        </div>
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div key={index} className="bg-white rounded-lg shadow-md overflow-hidden">
              <button onClick={() => setOpenIndex(openIndex === index ? null : index)} className="w-full px-6 py-4 text-left flex justify-between items-center hover:bg-gray-50 transition-colors">
                <span className="font-semibold text-gray-900">{faq.q}</span>
                <span className="text-blue-600 text-2xl">{openIndex === index ? '−' : '+'}</span>
              </button>
              {openIndex === index && (
                <div className="px-6 pb-4">
                  <p className="text-gray-600">{faq.a}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
