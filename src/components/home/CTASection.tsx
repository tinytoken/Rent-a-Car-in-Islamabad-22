import React from 'react';
import { MessageCircle } from 'lucide-react';

export const CTASection = () => {
  return (
    <section className="py-20 bg-emerald-500">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl md:text-5xl font-bold text-white mb-8 tracking-tight">
          Book Your Ride Now – Fast & Reliable Service in Islamabad
        </h2>
        <p className="text-emerald-50 text-xl mb-12 max-w-2xl mx-auto">
          Don't wait! Experience the most premium car rental service in the twin cities today.
        </p>
        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <a 
            href="tel:03258358368" 
            className="bg-white text-emerald-600 px-10 py-5 rounded-2xl font-bold text-xl shadow-xl hover:bg-zinc-50 transition-all"
          >
            Call 0325 8358368
          </a>
          <a 
            href="https://wa.me/923258358368" 
            className="bg-emerald-950 text-white px-10 py-5 rounded-2xl font-bold text-xl shadow-xl hover:bg-emerald-900 transition-all flex items-center justify-center gap-2"
          >
            <MessageCircle size={24} /> WhatsApp Now
          </a>
        </div>
      </div>
    </section>
  );
};
