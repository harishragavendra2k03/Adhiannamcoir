import React from 'react';
import { homeData } from '../../data/homeData';
import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles } from 'lucide-react';

const Sustainability = () => {
  const { sustainability } = homeData;
  return (
    <section className="py-20 bg-[#E4D6C2]/40 text-[#292824] border-t border-[#E4D6C2]">
      <div className="container mx-auto px-5 sm:px-8 lg:px-12 flex flex-col md:flex-row items-center gap-12">
        <div className="md:w-1/2">
          <div className="inline-flex items-center gap-2 rounded-full bg-[#E4D6C2] px-3.5 py-1 text-xs font-semibold text-[#A95332] mb-4">
            <Sparkles size={14} />
            <span>100% Biodegradable &amp; Natural</span>
          </div>
          <h2
            style={{ fontFamily: '"Playfair Display", Georgia, serif' }}
            className="text-3xl sm:text-4xl lg:text-5xl font-normal mb-6 text-[#292824]"
          >
            {sustainability.title}
          </h2>
          <p className="text-base sm:text-lg leading-relaxed text-[#5E5B53] font-light mb-8">
            {sustainability.description}
          </p>
          <Link
            to="/products"
            className="inline-flex items-center gap-2 rounded-full bg-[#A95332] px-7 py-3 text-sm font-semibold text-white shadow-sm transition-all hover:bg-[#8C4024] hover:shadow-md"
          >
            <span>Discover Eco Solutions</span>
            <ArrowRight size={16} />
          </Link>
        </div>
        <div className="md:w-1/2">
          <div className="relative rounded-2xl overflow-hidden border border-[#D3B58B]/50 shadow-xl bg-white p-2">
            <img
              src={sustainability.image}
              alt="Sustainability at Adhi Annam Coir"
              className="w-full h-80 sm:h-96 rounded-xl object-cover"
              onError={(e) => {
                e.currentTarget.onerror = null;
                e.currentTarget.src = "/images/about/gallery/coconuthusk.avif";
              }}
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Sustainability;