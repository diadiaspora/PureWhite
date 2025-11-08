import React from 'react';
import { TeamCard } from './TeamCard';

interface TeamProps {
  onBookWithDoctor: (doctorName: string) => void;
}

export const Team: React.FC<TeamProps> = ({ onBookWithDoctor }) => {
  const team = [
    { name: 'Dr. Michael Chen', role: 'Lead Dentist & Founder', credentials: 'DDS, Harvard School of Dental Medicine', specialty: 'Cosmetic Dentistry & Implants', image: 'https://d64gsuwffb70l.cloudfront.net/690f4f7e059df44ddd21c456_1762611160385_619d8d0c.webp' },
    { name: 'Dr. Sarah Williams', role: 'Cosmetic Dentist', credentials: 'DMD, UCLA School of Dentistry', specialty: 'Veneers & Smile Makeovers', image: 'https://d64gsuwffb70l.cloudfront.net/690f4f7e059df44ddd21c456_1762611162999_6939b045.webp' },
    { name: 'Dr. James Rodriguez', role: 'Orthodontist', credentials: 'DDS, MS Orthodontics', specialty: 'Invisalign & Braces', image: 'https://d64gsuwffb70l.cloudfront.net/690f4f7e059df44ddd21c456_1762611163760_8f8703aa.webp' },
    { name: 'Lisa Thompson', role: 'Dental Hygienist', credentials: 'RDH, Certified Hygienist', specialty: 'Preventive Care & Cleanings', image: 'https://d64gsuwffb70l.cloudfront.net/690f4f7e059df44ddd21c456_1762611165191_4f6f3e69.webp' },
  ];

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Meet Our Team</h2>
          <p className="text-xl text-gray-600">Expert professionals dedicated to your dental health</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {team.map((member, index) => (
            <TeamCard key={index} {...member} onBook={() => onBookWithDoctor(member.name)} />
          ))}
        </div>
      </div>
    </section>
  );
};
