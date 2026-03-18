import React from 'react';

export const VehicleSection = () => {
  const vehicles = [
    { name: "Economy Cars", types: "Cultus, Wagon R, Swift", image: "https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?auto=format&fit=crop&q=80&w=600" },
    { name: "Sedan", types: "Corolla, Civic, Yaris", image: "https://images.unsplash.com/photo-1550355291-bbee04a92027?auto=format&fit=crop&q=80&w=600" },
    { name: "SUVs", types: "Prado, Fortuner, Sportage", image: "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&q=80&w=600" },
    { name: "Luxury Cars", types: "Mercedes, Audi, BMW", image: "https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&q=80&w=600" }
  ];

  return (
    <section id="vehicles" className="py-24 bg-zinc-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-zinc-900 mb-4">Our Fleet</h2>
          <p className="text-zinc-600 max-w-2xl mx-auto">Choose from our wide range of well-maintained vehicles for any occasion.</p>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {vehicles.map((v, i) => (
            <div key={i} className="bg-white rounded-3xl overflow-hidden border border-zinc-200 shadow-sm hover:shadow-xl transition-all group">
              <div className="h-48 overflow-hidden">
                <img 
                  src={v.image} 
                  alt={v.name} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-zinc-900 mb-2">{v.name}</h3>
                <p className="text-zinc-500 text-sm">{v.types}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
