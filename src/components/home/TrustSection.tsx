import React from 'react';
import { Clock, UserCheck, ShieldCheck, Award } from 'lucide-react';
import { motion } from 'motion/react';

export const TrustSection = () => {
  const features = [
    {
      icon: <Clock className="text-emerald-500" size={32} />,
      title: "24/7 Availability",
      desc: "Round-the-clock service for airport transfers and emergency rentals."
    },
    {
      icon: <UserCheck className="text-emerald-500" size={32} />,
      title: "Professional Drivers",
      desc: "Experienced, verified, and courteous chauffeurs for a safe journey."
    },
    {
      icon: <ShieldCheck className="text-emerald-500" size={32} />,
      title: "Safe & Secure",
      desc: "Fully maintained vehicles with modern safety features for peace of mind."
    },
    {
      icon: <Award className="text-emerald-500" size={32} />,
      title: "Affordable Pricing",
      desc: "Transparent rates with no hidden charges for local and outstation trips."
    }
  ];

  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-zinc-900 mb-4">Why Choose Capital Drive?</h2>
          <p className="text-zinc-600 max-w-2xl mx-auto">We provide the most reliable rent a car service in Islamabad with a focus on customer satisfaction and safety.</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((f, i) => (
            <motion.div 
              key={i}
              whileHover={{ y: -10 }}
              className="p-8 rounded-3xl bg-zinc-50 border border-zinc-100 transition-all"
            >
              <div className="mb-6">{f.icon}</div>
              <h3 className="text-xl font-bold text-zinc-900 mb-3">{f.title}</h3>
              <p className="text-zinc-600 leading-relaxed">{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
