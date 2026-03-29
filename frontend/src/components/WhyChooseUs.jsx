import React from 'react';
import { Card, CardContent } from './ui/card';
import { Users, Award, Heart, DollarSign, Shield } from 'lucide-react';

const features = [
  {
    icon: Users,
    title: 'Experienced Dentists',
    description: 'Our team of highly qualified dentists brings over 15 years of combined experience in advanced dental care.'
  },
  {
    icon: Award,
    title: 'Advanced Technology',
    description: 'We use the latest dental equipment and techniques to ensure precise, efficient, and comfortable treatments.'
  },
  {
    icon: Heart,
    title: 'Pain-Free Procedures',
    description: 'Modern anesthesia techniques and gentle care ensure minimal discomfort during all procedures.'
  },
  {
    icon: DollarSign,
    title: 'Affordable Pricing',
    description: 'Quality dental care at competitive prices with flexible payment options and transparent cost structure.'
  },
  {
    icon: Shield,
    title: 'Personalized Care',
    description: 'Every patient receives customized treatment plans tailored to their specific dental needs and goals.'
  }
];

const WhyChooseUs = () => {
  return (
    <section className="py-20 lg:py-28 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-3xl lg:text-5xl font-bold text-gray-900">
            Why Choose Credence High Dental Care
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            We're committed to providing exceptional dental care that exceeds your expectations
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {features.map((feature, index) => {
            const IconComponent = feature.icon;
            return (
              <Card 
                key={index}
                className="border-2 border-sky-100 hover:border-sky-300 transition-all duration-300 hover:shadow-xl bg-white"
              >
                <CardContent className="p-8 space-y-4 text-center">
                  <div className="w-16 h-16 bg-sky-500 rounded-full flex items-center justify-center mx-auto">
                    <IconComponent className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {feature.description}
                  </p>
                </CardContent>
              </Card>
            );
          })}
        </div>

        <div className="bg-gradient-to-r from-sky-500 to-blue-500 rounded-3xl p-8 lg:p-12 text-white text-center">
          <h3 className="text-2xl lg:text-3xl font-bold mb-4">
            Your Comfort is Our Priority
          </h3>
          <p className="text-lg text-sky-50 max-w-3xl mx-auto">
            We understand dental anxiety. That's why we've created a warm, welcoming environment where patients feel relaxed and cared for throughout their visit.
          </p>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
