import React from 'react';
import { Star } from 'lucide-react';
import { Card, CardContent } from './ui/card';

const GoogleReviews = () => {
  return (
    <section className="py-20 lg:py-28 bg-gradient-to-b from-sky-50 to-white">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center justify-center gap-2 mb-6">
            <img 
              src="https://www.google.com/images/branding/googlelogo/1x/googlelogo_color_272x92dp.png"
              alt="Google"
              className="h-8"
            />
            <span className="text-2xl font-bold text-gray-900">Reviews</span>
          </div>

          <Card className="border-0 shadow-2xl bg-white">
            <CardContent className="p-12">
              <div className="flex justify-center gap-2 mb-6">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-10 h-10 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              
              <div className="space-y-4">
                <p className="text-5xl font-bold text-gray-900">4.9</p>
                <p className="text-xl text-gray-600">Based on 250+ Google Reviews</p>
                <p className="text-lg text-gray-700 max-w-2xl mx-auto leading-relaxed mt-6">
                  "Credence High Dental Care has consistently received excellent ratings from patients across Bangalore for exceptional dental care, professional service, and outstanding results."
                </p>
              </div>

              <div className="mt-8 pt-8 border-t border-gray-200">
                <p className="text-sm text-gray-600 mb-4">Patients appreciate our:</p>
                <div className="flex flex-wrap justify-center gap-3">
                  {['Professional Staff', 'Modern Equipment', 'Pain-Free Treatment', 'Clean Environment', 'Affordable Prices'].map((tag, index) => (
                    <span 
                      key={index}
                      className="px-4 py-2 bg-sky-100 text-sky-700 rounded-full text-sm font-medium"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default GoogleReviews;
