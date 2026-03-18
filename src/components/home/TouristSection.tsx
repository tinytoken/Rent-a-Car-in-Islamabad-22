import React from 'react';
import { Plane, ShieldCheck, Globe, MessageCircle } from 'lucide-react';

export const TouristSection = () => {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-emerald-900 rounded-[3rem] overflow-hidden shadow-2xl flex flex-col lg:flex-row">
          <div className="p-12 lg:p-20 lg:w-3/5 text-white">
            <h2 className="text-3xl md:text-5xl font-bold mb-8 tracking-tight">Visiting Pakistan? <br/><span className="text-emerald-400">We've Got You Covered.</span></h2>
            <p className="text-emerald-100 text-lg mb-10 leading-relaxed">
              For international tourists and overseas Pakistanis, we provide a specialized "Peace of Mind" service package. From the moment you land at Islamabad Airport, our team ensures your safety and comfort.
            </p>
            
            <ul className="space-y-6 mb-12">
              <li className="flex items-center gap-4">
                <div className="w-10 h-10 bg-emerald-800 rounded-full flex items-center justify-center flex-shrink-0">
                  <Plane size={20} />
                </div>
                <span>VIP Airport Meet & Greet Service</span>
              </li>
              <li className="flex items-center gap-4">
                <div className="w-10 h-10 bg-emerald-800 rounded-full flex items-center justify-center flex-shrink-0">
                  <ShieldCheck size={20} />
                </div>
                <span>Safe & Secure Travel for Families</span>
              </li>
              <li className="flex items-center gap-4">
                <div className="w-10 h-10 bg-emerald-800 rounded-full flex items-center justify-center flex-shrink-0">
                  <Globe size={20} />
                </div>
                <span>Guided Tours to Northern Areas & City Landmarks</span>
              </li>
            </ul>
            
            <a href="https://wa.me/923258358368" className="inline-flex items-center gap-2 bg-white text-emerald-900 px-8 py-4 rounded-2xl font-bold hover:bg-emerald-50 transition-all">
              Book Your Tourist Package <MessageCircle size={20} />
            </a>
          </div>
          <div className="lg:w-2/5 relative min-h-[400px]">
            <img 
              src="https://images.unsplash.com/photo-1627564010352-7063f6990e6a?auto=format&fit=crop&q=80&w=800" 
              alt="Tourism in Pakistan" 
              className="absolute inset-0 w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>
      </div>
    </section>
  );
};
