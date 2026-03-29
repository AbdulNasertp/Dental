import React from 'react';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from './ui/accordion';

const faqs = [
  {
    question: 'Do you accept insurance?',
    answer: 'Yes, we accept most major dental insurance plans. We also offer flexible payment options and affordable pricing for those without insurance. Please contact us to verify your specific insurance coverage.'
  },
  {
    question: 'Are dental treatments painful?',
    answer: 'We use modern anesthesia techniques and the latest technology to ensure minimal discomfort during all procedures. Most patients report feeling little to no pain during treatments. We prioritize your comfort throughout your visit.'
  },
  {
    question: 'How often should I visit the dentist?',
    answer: 'We recommend visiting the dentist every 6 months for regular checkups and cleanings. However, some patients may need more frequent visits based on their oral health needs. Our dentists will recommend a personalized schedule for you.'
  },
  {
    question: 'Do you offer emergency dental services?',
    answer: 'Yes, we provide emergency dental services for urgent cases like severe toothache, broken teeth, or dental injuries. Please call us immediately at +91-77606 57816 if you have a dental emergency.'
  },
  {
    question: 'How long does a root canal treatment take?',
    answer: 'Most root canal treatments can be completed in 1-2 visits, with each appointment lasting 60-90 minutes. The exact duration depends on the complexity of the case and which tooth is being treated.'
  },
  {
    question: 'What is the cost of dental implants?',
    answer: 'The cost of dental implants varies based on the number of implants needed and the complexity of your case. We offer competitive pricing and will provide a detailed cost estimate during your consultation. Financing options are also available.'
  },
  {
    question: 'Is teeth whitening safe?',
    answer: 'Yes, professional teeth whitening at our clinic is completely safe when performed by our experienced dentists. We use clinically approved whitening agents that won\'t damage your tooth enamel.'
  },
  {
    question: 'Do you treat children?',
    answer: 'Absolutely! We have specialized pediatric dentists who are trained to work with children. We create a friendly, comfortable environment that makes dental visits fun and stress-free for kids.'
  }
];

const FAQ = () => {
  return (
    <section id="faq" className="py-20 lg:py-28 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-3xl lg:text-5xl font-bold text-gray-900">
            Frequently Asked Questions
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Find answers to common questions about our dental services
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem 
                key={index} 
                value={`item-${index}`}
                className="border border-gray-200 rounded-xl px-6 bg-white shadow-sm hover:shadow-md transition-shadow"
              >
                <AccordionTrigger className="text-left text-lg font-semibold text-gray-900 hover:text-sky-600 py-5">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-gray-600 leading-relaxed pb-5">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>

        <div className="text-center mt-12">
          <p className="text-gray-600 text-lg">
            Have more questions?{' '}
            <a href="tel:+917760657816" className="text-sky-600 font-semibold hover:text-sky-700">
              Call us at +91-77606 57816
            </a>
          </p>
        </div>
      </div>
    </section>
  );
};

export default FAQ;
