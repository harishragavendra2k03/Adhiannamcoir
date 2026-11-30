import React from 'react';
import { Target, Compass, Award } from 'lucide-react';

const VisionMission = () => {
  return (
    <section className="py-20 bg-[#F5EFE5]">
      <div className="container mx-auto px-5 sm:px-8 lg:px-12">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="text-xs font-semibold uppercase tracking-[0.25em] text-[#A95332]">
            Guiding Principles
          </span>
          <h2
            style={{ fontFamily: '"Playfair Display", Georgia, serif' }}
            className="text-3xl md:text-4xl font-normal text-[#292824] mt-2"
          >
            Our Vision, Mission &amp; Values
          </h2>
        </div>

        <div className="grid gap-8 md:grid-cols-3">
          {/* Vision Card */}
          <div className="bg-white rounded-2xl border border-[#D3B58B]/35 shadow-sm p-8 transition-all hover:shadow-lg hover:-translate-y-1 border-t-4 border-t-[#A95332]">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#F5EFE5] text-[#A95332] mb-6">
              <Compass size={24} />
            </div>
            <h3
              style={{ fontFamily: '"Playfair Display", Georgia, serif' }}
              className="text-2xl font-normal mb-4 text-[#292824]"
            >
              Our Vision
            </h3>
            <p className="text-sm sm:text-base text-[#5E5B53] font-light leading-relaxed">
              To be a global benchmark in developing sustainable, high-grade natural coir solutions that advance environmental stewardship, eliminate non-biodegradable waste, and empower agricultural communities worldwide.
            </p>
          </div>

          {/* Mission Card */}
          <div className="bg-white rounded-2xl border border-[#D3B58B]/35 shadow-sm p-8 transition-all hover:shadow-lg hover:-translate-y-1 border-t-4 border-t-[#D3B58B]">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#F5EFE5] text-[#A95332] mb-6">
              <Target size={24} />
            </div>
            <h3
              style={{ fontFamily: '"Playfair Display", Georgia, serif' }}
              className="text-2xl font-normal mb-4 text-[#292824]"
            >
              Our Mission
            </h3>
            <p className="text-sm sm:text-base text-[#5E5B53] font-light leading-relaxed">
              To innovate and deliver precision-engineered coir products ensuring reliable performance, rapid customer satisfaction, and responsible production processes compliant with international export standards.
            </p>
          </div>

          {/* Values Card */}
          <div className="bg-white rounded-2xl border border-[#D3B58B]/35 shadow-sm p-8 transition-all hover:shadow-lg hover:-translate-y-1 border-t-4 border-t-[#292824]">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#F5EFE5] text-[#A95332] mb-6">
              <Award size={24} />
            </div>
            <h3
              style={{ fontFamily: '"Playfair Display", Georgia, serif' }}
              className="text-2xl font-normal mb-4 text-[#292824]"
            >
              Core Values
            </h3>
            <ul className="space-y-2.5 text-sm sm:text-base text-[#5E5B53] font-light">
              <li className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-[#A95332]" />
                <span className="font-medium text-[#292824]">Sustainability First:</span> 100% natural circular lifecycle
              </li>
              <li className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-[#A95332]" />
                <span className="font-medium text-[#292824]">Engineering Rigor:</span> ISO-certified consistency
              </li>
              <li className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-[#A95332]" />
                <span className="font-medium text-[#292824]">Customer Centricity:</span> Bespoke dimensioning &amp; specs
              </li>
              <li className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-[#A95332]" />
                <span className="font-medium text-[#292824]">Uncompromising Integrity:</span> Transparent international trade
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default VisionMission;