import React from 'react';
import { Globe, Star, Phone, MessageCircle, MapPin, Clock } from 'lucide-react';

export const Footer = () => {
  return (
    <footer className="bg-zinc-950 text-white pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div>
            <a href="#" className="text-2xl font-bold tracking-tighter mb-6 block">
              CAPITAL<span className="text-emerald-500">DRIVE</span>
            </a>
            <p className="text-zinc-400 leading-relaxed mb-6">
              Islamabad's premier car rental and airport transfer service. Reliable, safe, and available 24/7.
            </p>
            <div className="flex gap-4">
              <div className="w-10 h-10 bg-white/5 rounded-full flex items-center justify-center hover:bg-emerald-500 transition-all cursor-pointer">
                <Globe size={18} />
              </div>
              <div className="w-10 h-10 bg-white/5 rounded-full flex items-center justify-center hover:bg-emerald-500 transition-all cursor-pointer">
                <Star size={18} />
              </div>
            </div>
          </div>
          
          <div>
            <h4 className="text-lg font-bold mb-6">Quick Links</h4>
            <ul className="space-y-4 text-zinc-400">
              <li><a href="#" className="hover:text-emerald-500 transition-colors">Home</a></li>
              <li><a href="#services" className="hover:text-emerald-500 transition-colors">Our Services</a></li>
              <li><a href="#vehicles" className="hover:text-emerald-500 transition-colors">Our Fleet</a></li>
              <li><a href="#areas" className="hover:text-emerald-500 transition-colors">Areas Served</a></li>
              <li><a href="#faq" className="hover:text-emerald-500 transition-colors">FAQs</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-lg font-bold mb-6">Services</h4>
            <ul className="space-y-4 text-zinc-400">
              <li><a href="#" className="hover:text-emerald-500 transition-colors">Rent a Car Islamabad</a></li>
              <li><a href="#" className="hover:text-emerald-500 transition-colors">Airport Transfer</a></li>
              <li><a href="#" className="hover:text-emerald-500 transition-colors">Chauffeur Service</a></li>
              <li><a href="#" className="hover:text-emerald-500 transition-colors">City to City Travel</a></li>
              <li><a href="#" className="hover:text-emerald-500 transition-colors">Islamabad City Tours</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-lg font-bold mb-6">Contact Us</h4>
            <ul className="space-y-4 text-zinc-400">
              <li className="flex items-start gap-3">
                <Phone size={18} className="text-emerald-500 mt-1" />
                <span>0325 8358368</span>
              </li>
              <li className="flex items-start gap-3">
                <MessageCircle size={18} className="text-emerald-500 mt-1" />
                <span>WhatsApp: 0325 8358368</span>
              </li>
              <li className="flex items-start gap-3">
                <MapPin size={18} className="text-emerald-500 mt-1" />
                <span>Islamabad, Pakistan</span>
              </li>
              <li className="flex items-start gap-3">
                <Clock size={18} className="text-emerald-500 mt-1" />
                <span>Open 24/7</span>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="pt-10 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 text-zinc-500 text-sm">
          <p>© {new Date().getFullYear()} Capital Drive Rent A Car. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};
