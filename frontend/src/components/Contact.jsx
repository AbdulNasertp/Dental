import React from 'react';
import { MapPin, Phone, Mail, Clock, Facebook, Instagram, Linkedin } from 'lucide-react';

const Contact = () => {
  return (
    <section id="contact" className="py-20 lg:py-28 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-3xl lg:text-5xl font-bold text-gray-900">
            Visit Us
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            We're conveniently located in Arekere, Bannerghatta Road, Bangalore
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          <div className="space-y-8">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-sky-100 rounded-full flex items-center justify-center flex-shrink-0">
                <MapPin className="w-6 h-6 text-sky-600" />
              </div>
              <div>
                <h3 className="font-bold text-gray-900 mb-2">Our Location</h3>
                <p className="text-gray-600 leading-relaxed">
                  10, Deluxe Tower, Arekere Gate Main Road,<br />
                  Arekere Bannerghatta Rd, near RNS Motors,<br />
                  opposite Maruti Suzuki Genuine Parts,<br />
                  Bengaluru, Karnataka 560076
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-sky-100 rounded-full flex items-center justify-center flex-shrink-0">
                <Phone className="w-6 h-6 text-sky-600" />
              </div>
              <div>
                <h3 className="font-bold text-gray-900 mb-2">Phone</h3>
                <a 
                  href="tel:+917760657816"
                  className="text-sky-600 font-semibold hover:text-sky-700 text-lg"
                >
                  +91-77606 57816
                </a>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-sky-100 rounded-full flex items-center justify-center flex-shrink-0">
                <Mail className="w-6 h-6 text-sky-600" />
              </div>
              <div>
                <h3 className="font-bold text-gray-900 mb-2">Email</h3>
                <a 
                  href="mailto:info@credencedental.com"
                  className="text-sky-600 font-semibold hover:text-sky-700"
                >
                  info@credencedental.com
                </a>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-sky-100 rounded-full flex items-center justify-center flex-shrink-0">
                <Clock className="w-6 h-6 text-sky-600" />
              </div>
              <div>
                <h3 className="font-bold text-gray-900 mb-2">Working Hours</h3>
                <div className="text-gray-600 space-y-1">
                  <p>Monday - Saturday: 9:00 AM - 8:00 PM</p>
                  <p>Sunday: 10:00 AM - 2:00 PM</p>
                </div>
              </div>
            </div>

            <div className="pt-6">
              <h3 className="font-bold text-gray-900 mb-4">Follow Us</h3>
              <div className="flex gap-4">
                <a 
                  href="#" 
                  className="w-12 h-12 bg-sky-100 hover:bg-sky-500 rounded-full flex items-center justify-center text-sky-600 hover:text-white transition-all duration-300"
                  aria-label="Facebook"
                >
                  <Facebook className="w-5 h-5" />
                </a>
                <a 
                  href="#" 
                  className="w-12 h-12 bg-sky-100 hover:bg-sky-500 rounded-full flex items-center justify-center text-sky-600 hover:text-white transition-all duration-300"
                  aria-label="Instagram"
                >
                  <Instagram className="w-5 h-5" />
                </a>
                <a 
                  href="#" 
                  className="w-12 h-12 bg-sky-100 hover:bg-sky-500 rounded-full flex items-center justify-center text-sky-600 hover:text-white transition-all duration-300"
                  aria-label="LinkedIn"
                >
                  <Linkedin className="w-5 h-5" />
                </a>
              </div>
            </div>
          </div>

          <div className="rounded-2xl overflow-hidden shadow-2xl h-[500px]">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3889.5238!2d77.60823!3d12.88371!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTLCsDUzJzAxLjQiTiA3N8KwMzYnMjkuNiJF!5e0!3m2!1sen!2sin!4v1234567890"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Credence High Dental Care Location"
            ></iframe>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
