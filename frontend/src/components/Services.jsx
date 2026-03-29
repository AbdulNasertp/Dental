import React from 'react';
import { Card, CardContent } from './ui/card';
import { 
  Activity, 
  Smile, 
  Sparkles, 
  Scissors, 
  Baby, 
  Stethoscope 
} from 'lucide-react';

const services = [
  {
    icon: Activity,
    title: 'Root Canal Treatment',
    description: 'Advanced endodontic procedures to save your natural teeth with minimal discomfort and maximum success rates.'
  },
  {
    icon: Smile,
    title: 'Dental Implants',
    description: 'Permanent tooth replacement solutions using cutting-edge implant technology for a natural look and feel.'
  },
  {
    icon: Sparkles,
    title: 'Teeth Whitening',
    description: 'Professional whitening treatments for a brighter, more confident smile in just one visit.'
  },
  {
    icon: Scissors,
    title: 'Braces & Aligners',
    description: 'Modern orthodontic solutions including invisible aligners to straighten teeth comfortably and effectively.'
  },
  {
    icon: Baby,
    title: 'Pediatric Dentistry',
    description: 'Specialized dental care for children in a friendly, comfortable environment that makes visits fun.'
  },
  {
    icon: Stethoscope,
    title: 'General Dentistry',
    description: 'Comprehensive dental checkups, cleanings, and preventive care to maintain optimal oral health.'
  }
];

const Services = () => {
  return (
    <section id="services" className="py-20 lg:py-28 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-3xl lg:text-5xl font-bold text-gray-900">
            Our Services
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Comprehensive dental care solutions tailored to your unique needs
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => {
            const IconComponent = service.icon;
            return (
              <Card 
                key={index} 
                className="border-0 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 bg-white"
              >
                <CardContent className="p-8 space-y-4">
                  <div className="w-16 h-16 bg-sky-100 rounded-2xl flex items-center justify-center">
                    <IconComponent className="w-8 h-8 text-sky-600" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900">
                    {service.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {service.description}
                  </p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Services;
