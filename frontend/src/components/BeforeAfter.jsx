import React from 'react';
import { ArrowRight } from 'lucide-react';

const BeforeAfter = () => {
  const transformations = [
    {
      title: 'Teeth Whitening Results',
      image: 'https://images.pexels.com/photos/16212691/pexels-photo-16212691.png?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940',
      description: 'Professional whitening for a brighter smile'
    },
    {
      title: 'Dental Examination',
      image: 'https://images.pexels.com/photos/15073697/pexels-photo-15073697.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940',
      description: 'Comprehensive dental checkup and care'
    }
  ];

  return (
    <section className="py-20 lg:py-28 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-3xl lg:text-5xl font-bold text-gray-900">
            Smile Transformations
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            See the life-changing results we deliver every day
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {transformations.map((item, index) => (
            <div 
              key={index}
              className="group relative overflow-hidden rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300"
            >
              <div className="aspect-[4/3] overflow-hidden">
                <img 
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"></div>
              <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                <h3 className="text-2xl font-bold mb-2">{item.title}</h3>
                <p className="text-sky-100">{item.description}</p>
              </div>
              <div className="absolute top-4 right-4 w-12 h-12 bg-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <ArrowRight className="w-6 h-6 text-sky-600" />
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <p className="text-gray-600 text-lg">
            Join thousands of satisfied patients who have transformed their smiles with us
          </p>
        </div>
      </div>
    </section>
  );
};

export default BeforeAfter;
