import React from 'react';
import { Card, CardContent } from './ui/card';
import { Star, Quote } from 'lucide-react';

const testimonials = [
  {
    name: 'Priya Sharma',
    location: 'Bangalore',
    image: 'https://images.pexels.com/photos/7580822/pexels-photo-7580822.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940',
    rating: 5,
    text: 'I was always afraid of dental visits, but the team at Credence High Dental Care changed that completely. They made my root canal treatment completely painless and stress-free. Highly recommended!'
  },
  {
    name: 'Rajesh Kumar',
    location: 'Arekere',
    image: 'https://images.unsplash.com/photo-1649433658557-54cf58577c68?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NTYxODh8MHwxfHNlYXJjaHwzfHxpbmRpYW4lMjBwcm9mZXNzaW9uYWwlMjBwb3J0cmFpdHxlbnwwfHx8fDE3NzQ4MDI3MjR8MA&ixlib=rb-4.1.0&q=85',
    rating: 5,
    text: 'Got my dental implants done here and the results are amazing! The doctors are very professional and explain everything in detail. The clinic is very clean and modern. Best dental clinic in Bannerghatta Road area.'
  },
  {
    name: 'Ayesha Begum',
    location: 'BTM Layout',
    image: 'https://images.pexels.com/photos/33871730/pexels-photo-33871730.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940',
    rating: 5,
    text: 'Excellent service! My daughter needed braces and the pediatric dentist was so patient and friendly with her. The treatment plan was affordable and the results exceeded our expectations.'
  },
  {
    name: 'Arjun Reddy',
    location: 'Bangalore',
    image: 'https://images.unsplash.com/photo-1594489005731-5f1e09b71d00?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NTYxODh8MHwxfHNlYXJjaHwyfHxpbmRpYW4lMjBwcm9mZXNzaW9uYWwlMjBwb3J0cmFpdHxlbnwwfHx8fDE3NzQ4MDI3MjR8MA&ixlib=rb-4.1.0&q=85',
    rating: 5,
    text: 'I had teeth whitening done and I am extremely happy with the results. My smile looks brighter and more confident. The staff is very courteous and the clinic maintains high hygiene standards.'
  }
];

const Testimonials = () => {
  return (
    <section id="testimonials" className="py-20 lg:py-28 bg-gradient-to-b from-white to-sky-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-3xl lg:text-5xl font-bold text-gray-900">
            What Our Patients Say
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Real stories from real patients who trust us with their dental care
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {testimonials.map((testimonial, index) => (
            <Card 
              key={index}
              className="border-0 shadow-lg hover:shadow-2xl transition-shadow duration-300 bg-white"
            >
              <CardContent className="p-8">
                <div className="flex items-start gap-4 mb-6">
                  <img 
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="w-16 h-16 rounded-full object-cover"
                  />
                  <div className="flex-1">
                    <h4 className="font-bold text-gray-900 text-lg">{testimonial.name}</h4>
                    <p className="text-sm text-gray-600">{testimonial.location}</p>
                    <div className="flex gap-1 mt-2">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                      ))}
                    </div>
                  </div>
                  <Quote className="w-8 h-8 text-sky-200" />
                </div>
                <p className="text-gray-700 leading-relaxed italic">
                  "{testimonial.text}"
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
