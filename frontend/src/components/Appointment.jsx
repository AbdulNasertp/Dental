import React, { useState } from 'react';
import { Button } from './ui/button';
import { Card, CardContent } from './ui/card';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Phone, MessageCircle, Calendar } from 'lucide-react';
import { useToast } from '../hooks/use-toast';

const Appointment = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    service: '',
    date: '',
    message: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Frontend-only form submission
    toast({
      title: "Appointment Request Received!",
      description: "We'll contact you within 24 hours to confirm your appointment.",
    });
    
    // Reset form
    setFormData({
      name: '',
      phone: '',
      email: '',
      service: '',
      date: '',
      message: ''
    });
  };

  const whatsappNumber = '917760657816';
  const whatsappMessage = encodeURIComponent('Hi, I would like to book an appointment at Credence High Dental Care.');

  return (
    <section id="appointment" className="py-20 lg:py-28 bg-gradient-to-br from-sky-500 via-blue-500 to-sky-600 relative overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-96 h-96 bg-white rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-white rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-12 space-y-4">
          <h2 className="text-3xl lg:text-5xl font-bold text-white">
            Book Your Appointment
          </h2>
          <p className="text-lg text-sky-50 max-w-2xl mx-auto">
            Take the first step towards a healthier, brighter smile
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          <Card className="border-0 shadow-2xl bg-white lg:col-span-2">
            <CardContent className="p-8">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-gray-700">Full Name *</label>
                    <Input
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Enter your name"
                      required
                      className="border-gray-300 focus:border-sky-500 focus:ring-sky-500"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-gray-700">Phone Number *</label>
                    <Input
                      name="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="+91 XXXXX XXXXX"
                      required
                      className="border-gray-300 focus:border-sky-500 focus:ring-sky-500"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-semibold text-gray-700">Email Address *</label>
                  <Input
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="your.email@example.com"
                    required
                    className="border-gray-300 focus:border-sky-500 focus:ring-sky-500"
                  />
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-gray-700">Service Required</label>
                    <select
                      name="service"
                      value={formData.service}
                      onChange={handleChange}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-sky-500"
                    >
                      <option value="">Select a service</option>
                      <option value="general">General Checkup</option>
                      <option value="root-canal">Root Canal Treatment</option>
                      <option value="implants">Dental Implants</option>
                      <option value="whitening">Teeth Whitening</option>
                      <option value="braces">Braces & Aligners</option>
                      <option value="pediatric">Pediatric Dentistry</option>
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-gray-700">Preferred Date</label>
                    <Input
                      name="date"
                      type="date"
                      value={formData.date}
                      onChange={handleChange}
                      className="border-gray-300 focus:border-sky-500 focus:ring-sky-500"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-semibold text-gray-700">Additional Message</label>
                  <Textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Tell us about your dental concerns..."
                    rows={4}
                    className="border-gray-300 focus:border-sky-500 focus:ring-sky-500"
                  />
                </div>

                <Button 
                  type="submit"
                  className="w-full bg-sky-500 hover:bg-sky-600 text-white py-6 text-lg font-semibold"
                >
                  <Calendar className="mr-2 w-5 h-5" />
                  Request Appointment
                </Button>
              </form>
            </CardContent>
          </Card>

          <div className="space-y-6">
            <Card className="border-0 shadow-2xl bg-white">
              <CardContent className="p-6 text-center space-y-4">
                <div className="w-16 h-16 bg-sky-100 rounded-full flex items-center justify-center mx-auto">
                  <Phone className="w-8 h-8 text-sky-600" />
                </div>
                <div>
                  <h3 className="font-bold text-gray-900 mb-2">Call Us</h3>
                  <a 
                    href="tel:+917760657816"
                    className="text-sky-600 font-semibold text-lg hover:text-sky-700"
                  >
                    +91-77606 57816
                  </a>
                  <p className="text-sm text-gray-600 mt-2">Mon - Sat: 9 AM - 8 PM</p>
                </div>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-2xl bg-gradient-to-br from-green-500 to-green-600 text-white">
              <CardContent className="p-6 text-center space-y-4">
                <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto">
                  <MessageCircle className="w-8 h-8 text-white" />
                </div>
                <div>
                  <h3 className="font-bold mb-2">WhatsApp Us</h3>
                  <p className="text-sm text-green-50 mb-4">Get instant response</p>
                  <Button 
                    asChild
                    className="w-full bg-white text-green-600 hover:bg-green-50"
                  >
                    <a 
                      href={`https://wa.me/${whatsappNumber}?text=${whatsappMessage}`}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Chat on WhatsApp
                    </a>
                  </Button>
                </div>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-2xl bg-white">
              <CardContent className="p-6">
                <h3 className="font-bold text-gray-900 mb-3 text-center">Emergency?</h3>
                <p className="text-sm text-gray-600 text-center mb-4">
                  For dental emergencies, call us immediately!
                </p>
                <Button 
                  asChild
                  variant="outline"
                  className="w-full border-2 border-red-500 text-red-600 hover:bg-red-50"
                >
                  <a href="tel:+917760657816">
                    Emergency Hotline
                  </a>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Appointment;
