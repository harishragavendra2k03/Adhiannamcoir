import React from 'react';
import { Globe2, Anchor, Clock, Users2 } from 'lucide-react';

const Stats = () => {
  const stats = [
    { label: 'Countries Served', value: '30+', icon: Globe2 },
    { label: 'Strategic Shipping Ports', value: '3 Ports', icon: Anchor },
    { label: 'Standard Production Lead Time', value: '3-4 Weeks', icon: Clock },
    { label: 'Global Enterprise Partners', value: '180+', icon: Users2 },
  ];

  return (
    <section className="py-20 bg-[#E4D6C2]/35 border-y border-[#E4D6C2]">
      <div className="container mx-auto px-5 sm:px-8 lg:px-12">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="text-xs font-semibold uppercase tracking-[0.25em] text-[#A95332]">
            Worldwide Footprint
          </span>
          <h2
            style={{ fontFamily: '"Playfair Display", Georgia, serif' }}
            className="text-3xl md:text-4xl font-normal text-[#292824] mt-2"
          >
            Our Global Export Reach
          </h2>
          <p className="mt-3 text-sm text-[#5E5B53] font-light">
            Connecting South Indian natural fibres with global industries through dependable maritime logistics.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((s, i) => {
            const IconComp = s.icon;
            return (
              <div
                key={i}
                className="bg-white rounded-2xl border border-[#D3B58B]/35 shadow-sm hover:shadow-xl transition-all duration-300 p-8 text-center hover:-translate-y-1"
              >
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-[#F5EFE5] text-[#A95332] mb-4">
                  <IconComp size={24} />
                </div>
                <div
                  style={{ fontFamily: '"Playfair Display", Georgia, serif' }}
                  className="text-3xl sm:text-4xl font-medium text-[#A95332] mb-1"
                >
                  {s.value}
                </div>
                <div className="text-xs sm:text-sm font-medium text-[#292824] uppercase tracking-wider">
                  {s.label}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Stats;