import React from 'react';
import { homeData } from '../../data/homeData';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const HomeAbout = () => {
  const { about } = homeData;
  return (
    <section className="py-20 bg-[#F5EFE5] text-[#292824] border-b border-[#E4D6C2]">
      <div className="container mx-auto px-5 sm:px-8 lg:px-12 flex flex-col md:flex-row items-center gap-12">
        <div className="md:w-1/2">
          <span className="text-xs font-semibold uppercase tracking-[0.25em] text-[#A95332]">
            Heritage &amp; Expertise
          </span>
          <h2
            style={{ fontFamily: '"Playfair Display", Georgia, serif' }}
            className="text-3xl sm:text-4xl lg:text-5xl font-normal mt-3 mb-6 text-[#292824]"
          >
            {about.title}
          </h2>
          <p className="text-base sm:text-lg leading-relaxed text-[#5E5B53] mb-8 font-light">
            {about.description}
          </p>
          <Link
            to="/about"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#A95332] hover:text-[#8C4024] group"
          >
            <span>Learn More About Our Journey</span>
            <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
        <div className="md:w-1/2">
          <div className="relative rounded-2xl overflow-hidden border border-[#D3B58B]/40 shadow-xl bg-white p-2">
            <img
              src={about.image}
              alt="About Adhi Annam Coir"
              className="w-full h-80 sm:h-96 rounded-xl object-cover"
              onError={(e) => {
                e.currentTarget.onerror = null;
                e.currentTarget.src = "/images/about/gallery/About1.avif";
              }}
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default HomeAbout;