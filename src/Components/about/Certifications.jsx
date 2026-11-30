import React from 'react';
import { Award, ShieldCheck } from 'lucide-react';

const Certifications = () => {
  const certs = [
    { name: 'ISO 9001:2015', label: 'Quality Management Systems', standard: 'Certified' },
    { name: 'ISO 14001:2015', label: 'Environmental Management', standard: 'Certified' },
    { name: 'ISPM-15 Exempt', label: 'International Phytosanitary Standards', standard: 'Compliant' },
    { name: 'ZED Gold Certification', label: 'Zero Defect Zero Effect', standard: 'Audited' },
  ];

  return (
    <section className="py-20 bg-[#E4D6C2]/30 border-y border-[#E4D6C2]">
      <div className="container mx-auto px-5 sm:px-8 lg:px-12">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="text-xs font-semibold uppercase tracking-[0.25em] text-[#A95332]">
            Audited Standards
          </span>
          <h2
            style={{ fontFamily: '"Playfair Display", Georgia, serif' }}
            className="text-3xl md:text-4xl font-normal text-[#292824] mt-2"
          >
            International Certifications
          </h2>
          <p className="mt-3 text-sm text-[#5E5B53] font-light">
            Our facilities follow strict global standards for quality assurance, environmental compliance, and ethical production.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-4">
          {certs.map((c, i) => (
            <div
              key={i}
              className="bg-white rounded-2xl border border-[#D3B58B]/35 shadow-sm p-6 flex flex-col items-center text-center transition-all hover:-translate-y-1 hover:shadow-md"
            >
              <div className="h-14 w-14 rounded-2xl bg-[#F5EFE5] text-[#A95332] flex items-center justify-center mb-4">
                <ShieldCheck size={28} />
              </div>
              <h3
                style={{ fontFamily: '"Playfair Display", Georgia, serif' }}
                className="text-lg font-medium text-[#292824]"
              >
                {c.name}
              </h3>
              <p className="text-xs text-[#5E5B53] mt-1 mb-3 font-light">{c.label}</p>
              <span className="rounded-full bg-[#E4D6C2] px-3 py-1 text-[10px] font-semibold text-[#A95332] uppercase tracking-wider">
                {c.standard}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Certifications;