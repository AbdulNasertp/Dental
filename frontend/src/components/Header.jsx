import React, { useState } from 'react';
import { Phone, Menu, X } from 'lucide-react';
import { Button } from './ui/button';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMenuOpen(false);
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 bg-white/95 backdrop-blur-sm shadow-sm z-50">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-sky-100 rounded-full flex items-center justify-center">
              <span className="text-sky-600 font-bold text-xl">C</span>
            </div>
            <div>
              <h1 className="text-xl font-bold text-gray-900">Credence High Dental Care</h1>
              <p className="text-xs text-gray-600">Arekere, Bangalore</p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-8">
            <button onClick={() => scrollToSection('services')} className="text-gray-700 hover:text-sky-600 transition-colors">
              Services
            </button>
            <button onClick={() => scrollToSection('about')} className="text-gray-700 hover:text-sky-600 transition-colors">
              About
            </button>
            <button onClick={() => scrollToSection('testimonials')} className="text-gray-700 hover:text-sky-600 transition-colors">
              Testimonials
            </button>
            <button onClick={() => scrollToSection('faq')} className="text-gray-700 hover:text-sky-600 transition-colors">
              FAQ
            </button>
            <button onClick={() => scrollToSection('contact')} className="text-gray-700 hover:text-sky-600 transition-colors">
              Contact
            </button>
            <a href="tel:+917760657816" className="flex items-center text-sky-600 font-semibold hover:text-sky-700 transition-colors">
              <Phone className="w-4 h-4 mr-2" />
              +91-77606 57816
            </a>
            <Button onClick={() => scrollToSection('appointment')} className="bg-sky-500 hover:bg-sky-600 text-white">
              Book Appointment
            </Button>
          </nav>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="lg:hidden p-2 text-gray-700"
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <nav className="lg:hidden mt-4 pb-4 border-t border-gray-200 pt-4">
            <div className="flex flex-col space-y-3">
              <button onClick={() => scrollToSection('services')} className="text-left text-gray-700 hover:text-sky-600 transition-colors py-2">
                Services
              </button>
              <button onClick={() => scrollToSection('about')} className="text-left text-gray-700 hover:text-sky-600 transition-colors py-2">
                About
              </button>
              <button onClick={() => scrollToSection('testimonials')} className="text-left text-gray-700 hover:text-sky-600 transition-colors py-2">
                Testimonials
              </button>
              <button onClick={() => scrollToSection('faq')} className="text-left text-gray-700 hover:text-sky-600 transition-colors py-2">
                FAQ
              </button>
              <button onClick={() => scrollToSection('contact')} className="text-left text-gray-700 hover:text-sky-600 transition-colors py-2">
                Contact
              </button>
              <a href="tel:+917760657816" className="flex items-center text-sky-600 font-semibold py-2">
                <Phone className="w-4 h-4 mr-2" />
                +91-77606 57816
              </a>
              <Button onClick={() => scrollToSection('appointment')} className="bg-sky-500 hover:bg-sky-600 text-white w-full">
                Book Appointment
              </Button>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
};

export default Header;
