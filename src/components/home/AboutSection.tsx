import React from 'react';
import { CheckCircle2 } from 'lucide-react';

export const AboutSection = () => {
  return (
    <section className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="relative">
            <div className="aspect-square rounded-3xl overflow-hidden shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?auto=format&fit=crop&q=80&w=1000" 
                alt="Professional driver service" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute -bottom-8 -right-8 bg-emerald-500 text-white p-8 rounded-3xl shadow-xl hidden md:block">
              <p className="text-4xl font-bold mb-1">10+</p>
              <p className="text-sm font-medium opacity-90">Years of Excellence</p>
            </div>
          </div>
          
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-zinc-900 mb-6">About Capital Drive Rent A Car</h2>
            <p className="text-zinc-600 text-lg leading-relaxed mb-6">
              Capital Drive Rent A Car is Islamabad's leading transportation provider, dedicated to offering premium car rental and airport transfer services. We understand the unique needs of both local residents and international tourists visiting Pakistan. Our mission is to provide a seamless, safe, and comfortable travel experience across Islamabad, Rawalpindi, and beyond.
            </p>
            <p className="text-zinc-600 text-lg leading-relaxed mb-8">
              Whether you need a luxury sedan for a business meeting in Blue Area, a rugged SUV for a trip to Murree, or a reliable airport pickup at 3 AM, we are here for you. Our fleet is meticulously maintained, and our drivers are professionally trained to ensure your journey is nothing short of perfect.
            </p>
            <div className="grid grid-cols-2 gap-6">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="text-emerald-500 mt-1" size={20} />
                <div>
                  <p className="font-bold text-zinc-900">Verified Drivers</p>
                  <p className="text-sm text-zinc-500">Safe & reliable travel</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle2 className="text-emerald-500 mt-1" size={20} />
                <div>
                  <p className="font-bold text-zinc-900">Modern Fleet</p>
                  <p className="text-sm text-zinc-500">Clean & well-maintained</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
