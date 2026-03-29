import React from 'react';
import { CheckCircle2 } from 'lucide-react';

const About = () => {
  const highlights = [
    'State-of-the-art dental equipment',
    'Highly experienced dental professionals',
    'Sterilized and hygienic environment',
    'Personalized treatment plans',
    'Emergency dental services available',
    'Affordable and transparent pricing'
  ];

  return (
    <section id="about" className="py-20 lg:py-28 bg-gradient-to-b from-sky-50 to-white">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div className="space-y-6">
            <div className="space-y-4">
              <h2 className="text-3xl lg:text-5xl font-bold text-gray-900">
                About Credence High Dental Care
              </h2>
              <p className="text-lg text-gray-600 leading-relaxed">
                Located in the heart of Bannerghatta Road, Bangalore, Credence High Dental Care is your trusted partner for comprehensive dental health. We combine advanced technology with compassionate care to deliver exceptional results.
              </p>
              <p className="text-lg text-gray-600 leading-relaxed">
                Our team of experienced dentists and dental specialists are committed to providing world-class treatment in a comfortable, patient-first environment. From routine checkups to complex procedures, we ensure every visit is stress-free and effective.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 gap-4 pt-4">
              {highlights.map((highlight, index) => (
                <div key={index} className="flex items-start gap-3">
                  <CheckCircle2 className="w-6 h-6 text-sky-600 flex-shrink-0 mt-0.5" />
                  <p className="text-gray-700">{highlight}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-4">
              <div className="rounded-2xl overflow-hidden shadow-lg">
                <img 
                  src="https://images.pexels.com/photos/305567/pexels-photo-305567.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940"
                  alt="Modern dental clinic"
                  className="w-full h-64 object-cover"
                />
              </div>
              <div className="rounded-2xl overflow-hidden shadow-lg">
                <img 
                  src="https://images.pexels.com/photos/3845843/pexels-photo-3845843.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940"
                  alt="Patient care"
                  className="w-full h-48 object-cover"
                />
              </div>
            </div>
            <div className="pt-8 space-y-4">
              <div className="rounded-2xl overflow-hidden shadow-lg">
                <img 
                  src="https://images.pexels.com/photos/6502635/pexels-photo-6502635.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940"
                  alt="Professional dental care"
                  className="w-full h-48 object-cover"
                />
              </div>
              <div className="bg-sky-500 text-white p-6 rounded-2xl shadow-lg">
                <p className="text-4xl font-bold mb-2">15+</p>
                <p className="text-sky-100">Expert Dentists</p>
                <p className="text-sm text-sky-100 mt-2">Specialized in various dental treatments</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
