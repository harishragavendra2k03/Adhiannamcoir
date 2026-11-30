import React from 'react';
import { CheckCircle2 } from 'lucide-react';

const Intro = () => {
  const points = [
    "Established in 2007 with dedicated manufacturing headquarters",
    "Strategically situated in Pollachi, Tamil Nadu coconut belt",
    "Advanced non-woven, needlefelt, and vulcanizing production lines",
    "Rigorous ISO 9001:2015 & ISO 14001:2015 audited quality control",
    "Serving leading markets across Europe, Americas, Asia, and India",
    "Dedicated commitment to environmental sustainability & client trust",
  ];

  return (
    <section className="py-20 px-5 sm:px-8 lg:px-12 container mx-auto">
      <div className="flex flex-col lg:flex-row items-center gap-12">
        <div className="w-full lg:w-1/2">
          <div className="relative rounded-3xl border border-[#D3B58B]/40 bg-white p-3 shadow-xl">
            <img
              src="/images/about/gallery/About1.avif"
              alt="Adhi Annam Coir Manufacturing"
              className="w-full h-auto rounded-2xl object-cover shadow-sm"
              onError={(e) => {
                e.currentTarget.onerror = null;
                e.currentTarget.src = "https://static.wixstatic.com/media/d79127_c450c39e7c8247778750c4b1108fec67~mv2.png";
              }}
            />
          </div>
        </div>

        <div className="w-full lg:w-1/2">
          <span className="text-xs font-semibold uppercase tracking-[0.25em] text-[#A95332]">
            Corporate Profile
          </span>
          <h2
            style={{ fontFamily: '"Playfair Display", Georgia, serif' }}
            className="text-3xl sm:text-4xl lg:text-5xl font-normal mt-3 mb-6 text-[#292824]"
          >
            About Adhi Annam Coir Comforts Pvt. Ltd.
          </h2>
          <p className="text-base sm:text-lg text-[#5E5B53] font-light leading-relaxed mb-6">
            Established in 2007 in Pollachi, Tamil Nadu, we specialize in manufacturing premium sustainable and biodegradable coir products. Our diverse international portfolio includes coir-based growing mediums, ISPM-15 exempt packaging materials, erosion control geotextiles, and custom bio-composite solutions.
          </p>

          <div className="space-y-3">
            {points.map((pt, i) => (
              <div key={i} className="flex items-start gap-3">
                <div className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#E4D6C2] text-[#A95332] mt-0.5">
                  <CheckCircle2 size={14} />
                </div>
                <p className="text-sm sm:text-base text-[#292824] font-medium">{pt}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Intro;