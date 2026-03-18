import React from 'react';

export const AreasServed = () => {
  const areas = [
    "Islamabad City", "Rawalpindi", "DHA Phase 1-5", "Bahria Town", 
    "Blue Area", "F-10 & F-11", "G-Sectors", "Islamabad Airport",
    "Saddar Rawalpindi", "Gulberg Greens"
  ];

  return (
    <section id="areas" className="py-24 bg-zinc-950 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Areas We Serve</h2>
          <p className="text-zinc-400 max-w-2xl mx-auto">Providing 24/7 car rental and airport transfer services across the twin cities and surrounding areas.</p>
        </div>
        
        <div className="flex flex-wrap justify-center gap-4">
          {areas.map((area, i) => (
            <div key={i} className="px-6 py-3 bg-white/5 border border-white/10 rounded-full text-zinc-300 font-medium hover:bg-emerald-500 hover:text-white hover:border-emerald-500 transition-all cursor-default">
              {area}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
