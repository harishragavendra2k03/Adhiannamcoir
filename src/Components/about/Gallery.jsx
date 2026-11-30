import React from 'react';

const Gallery = () => {
  const images = [
    {
      src: 'https://static.wixstatic.com/media/d79127_c450c39e7c8247778750c4b1108fec67~mv2.png',
      alt: 'Raw Coconut Fibre Processing',
      caption: 'Fibre Extraction & Quality Screening',
    },
    {
      src: 'https://static.wixstatic.com/media/ab8198_e0a2b899735b4d9ba9cf4519a34e706d~mv2.jpg',
      alt: 'Needlefelt & Sheet Line',
      caption: 'Automated Non-Woven Line',
    },
    {
      src: 'https://static.wixstatic.com/media/d79127_c372723bab94492c82306a1d9f97d7ce~mv2.png',
      alt: 'Precision Finishing & Trimming',
      caption: 'Quality Inspection & Dimensioning',
    },
    {
      src: 'https://static.wixstatic.com/media/d79127_8ac6ed898e1d4f7fbaf2a55ed12aa59f~mv2.png',
      alt: 'Container Packing & Export Dispatch',
      caption: 'Export Haulage to Seaports',
    },
  ];

  return (
    <section className="py-20 bg-[#F5EFE5]">
      <div className="container mx-auto px-5 sm:px-8 lg:px-12">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="text-xs font-semibold uppercase tracking-[0.25em] text-[#A95332]">
            Factory Tour
          </span>
          <h2
            style={{ fontFamily: '"Playfair Display", Georgia, serif' }}
            className="text-3xl md:text-4xl font-normal text-[#292824] mt-2"
          >
            Pollachi Manufacturing Facility
          </h2>
          <p className="mt-3 text-sm text-[#5E5B53] font-light">
            Modern non-woven machinery paired with natural raw material abundance in South India.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {images.map((item, i) => (
            <div
              key={i}
              className="group overflow-hidden rounded-2xl border border-[#D3B58B]/35 bg-white shadow-sm transition-all duration-300 hover:shadow-xl hover:-translate-y-1"
            >
              <div className="aspect-[4/3] overflow-hidden bg-[#E4D6C2]/40">
                <img
                  src={item.src}
                  alt={item.alt}
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-108"
                  loading="lazy"
                />
              </div>
              <div className="p-4 border-t border-[#E4D6C2]">
                <p className="text-xs font-semibold text-[#292824]">{item.caption}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Gallery;