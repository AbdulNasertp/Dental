import React from 'react';
import Hero from '../components/Hero';
import Services from '../components/Services';
import About from '../components/About';
import WhyChooseUs from '../components/WhyChooseUs';
import Testimonials from '../components/Testimonials';
import BeforeAfter from '../components/BeforeAfter';
import Appointment from '../components/Appointment';
import Contact from '../components/Contact';
import FAQ from '../components/FAQ';
import GoogleReviews from '../components/GoogleReviews';

const Home = () => {
  return (
    <div className="min-h-screen">
      <Hero />
      <Services />
      <About />
      <WhyChooseUs />
      <Testimonials />
      <BeforeAfter />
      <GoogleReviews />
      <FAQ />
      <Appointment />
      <Contact />
    </div>
  );
};

export default Home;
