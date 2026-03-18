import React, { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export const FAQSection = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      q: "How do I book a car with Capital Drive?",
      a: "You can book easily by calling us at 0325 8358368 or sending a WhatsApp message. We'll confirm your booking instantly."
    },
    {
      q: "Do you provide 24/7 airport transfer services?",
      a: "Yes, we operate 24/7 for airport pickups and drops at Islamabad International Airport. We recommend booking at least 2 hours in advance."
    },
    {
      q: "Are the drivers professional and verified?",
      a: "Absolutely. All our drivers undergo background checks and are trained to provide professional chauffeur services for both local and international clients."
    },
    {
      q: "What are your rates for city-to-city travel?",
      a: "Our rates depend on the destination and vehicle type. We offer competitive fixed rates for popular routes like Islamabad to Lahore or Murree."
    },
    {
      q: "Can I rent a car without a driver?",
      a: "Currently, we primarily focus on car rental with professional drivers to ensure the highest safety and service standards for our clients."
    }
  ];

  return (
    <section id="faq" className="py-24 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-zinc-900 mb-4">Frequently Asked Questions</h2>
          <p className="text-zinc-600">Everything you need to know about our rent a car services in Islamabad.</p>
        </div>
        
        <div className="space-y-4">
          {faqs.map((faq, i) => (
            <div key={i} className="border border-zinc-200 rounded-2xl overflow-hidden">
              <button 
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="w-full px-8 py-6 flex items-center justify-between text-left hover:bg-zinc-50 transition-colors"
              >
                <span className="font-bold text-zinc-900 text-lg">{faq.q}</span>
                {openIndex === i ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
              </button>
              <AnimatePresence>
                {openIndex === i && (
                  <motion.div 
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="px-8 pb-6 text-zinc-600 leading-relaxed"
                  >
                    {faq.a}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
