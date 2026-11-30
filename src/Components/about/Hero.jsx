import React from 'react';

const Hero = () => {
  return (
    <section
      className="relative bg-cover bg-center min-h-[50vh] flex items-center justify-center overflow-hidden my-12"
      style={{ backgroundImage: `url("/images/about/gallery/About1.avif")` }}
    >
      <div className="absolute inset-0 bg-[#292824]/85" />
      <div className="relative z-10 text-center px-6 py-20 max-w-4xl mx-auto text-white">
        <span className="text-xs font-semibold uppercase tracking-[0.25em] text-[#D3B58B] mb-4 inline-block">
          Our Foundation
        </span>
        <h2
          style={{ fontFamily: '"Playfair Display", Georgia, serif' }}
          className="text-3xl md:text-5xl font-normal text-white mb-6 leading-tight"
        >
          Championing Sustainability Through Innovative Natural Fibre Engineering
        </h2>
        <p className="text-base md:text-lg text-[#F5EFE5]/90 font-light max-w-2xl mx-auto leading-relaxed">
          Adhi Annam Coir Comforts Pvt. Ltd. has been an industry pioneer since 2007, delivering high-quality, biodegradable coir solutions to global business partners across six continents.
        </p>
      </div>
    </section>
  );
};

export default Hero;