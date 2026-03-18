import React from 'react';
import { Car, Plane, UserCheck, Navigation, Globe, MapPin, ChevronDown } from 'lucide-react';

export const ServicesSection = () => {
  const services = [
    {
      icon: <Car size={24} />,
      title: "Rent a Car Islamabad",
      desc: "Wide range of economy and luxury cars for daily, weekly, or monthly rental in Islamabad.",
      link: "#"
    },
    {
      icon: <Plane size={24} />,
      title: "Airport Transfer",
      desc: "Punctual pickup and drop-off services for Islamabad International Airport (ISB) 24/7.",
      link: "#"
    },
    {
      icon: <UserCheck size={24} />,
      title: "Chauffeur Service",
      desc: "Professional drivers for business meetings, events, or personal city travel.",
      link: "#"
    },
    {
      icon: <Navigation size={24} />,
      title: "City to City Travel",
      desc: "Comfortable long-distance travel from Islamabad to Lahore, Murree, Peshawar, and more.",
      link: "#"
    },
    {
      icon: <Globe size={24} />,
      title: "Islamabad City Tours",
      desc: "Guided tours to Faisal Mosque, Daman-e-Koh, Monal, and other tourist spots.",
      link: "#"
    },
    {
      icon: <MapPin size={24} />,
      title: "Hotel Pickup & Drop",
      desc: "Seamless transfers between your hotel and any destination in the twin cities.",
      link: "#"
    }
  ];

  return (
    <section id="services" className="py-24 bg-zinc-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="max-w-2xl">
            <h2 className="text-3xl md:text-5xl font-bold text-zinc-900 mb-4 tracking-tight">Our Premium Services</h2>
            <p className="text-zinc-600 text-lg">Comprehensive transportation solutions tailored for every need, from airport transfers to luxury city tours.</p>
          </div>
          <a href="tel:03258358368" className="text-emerald-600 font-bold flex items-center gap-2 hover:underline">
            View All Services <Navigation size={16} />
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((s, i) => (
            <div key={i} className="group p-8 bg-white rounded-3xl border border-zinc-200 hover:border-emerald-500/30 hover:shadow-2xl hover:shadow-emerald-500/5 transition-all">
              <div className="w-12 h-12 bg-emerald-500/10 text-emerald-600 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-emerald-500 group-hover:text-white transition-all">
                {s.icon}
              </div>
              <h3 className="text-2xl font-bold text-zinc-900 mb-4">{s.title}</h3>
              <p className="text-zinc-600 mb-6 leading-relaxed">{s.desc}</p>
              <a href={s.link} className="inline-flex items-center gap-2 text-sm font-bold text-zinc-900 hover:text-emerald-600 transition-colors">
                Learn More <ChevronDown size={16} className="-rotate-90" />
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
