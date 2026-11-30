import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

const CTA = () => {
  return (
    <section className="py-20 bg-[#292824] text-center text-[#F5EFE5] border-t border-[#A95332]/30">
      <div className="container mx-auto px-5 sm:px-8 max-w-4xl">
        <span className="text-xs font-semibold uppercase tracking-[0.25em] text-[#D3B58B] mb-3 inline-block">
          Partnership Opportunities
        </span>
        <h2
          style={{ fontFamily: '"Playfair Display", Georgia, serif' }}
          className="text-3xl md:text-5xl font-normal text-white mb-5 leading-tight"
        >
          Let's Build a Sustainable Future Together
        </h2>
        <p className="text-sm sm:text-base text-[#F5EFE5]/80 font-light mb-8 max-w-2xl mx-auto leading-relaxed">
          Explore our certified natural coir solutions and collaborate with our export team to manufacture custom eco-friendly products for your regional markets.
        </p>
        <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
          <Link
            to="/products"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#A95332] hover:bg-[#8C4024] text-white font-semibold py-3.5 px-8 rounded-full shadow-md transition-all hover:shadow-xl hover:-translate-y-0.5"
          >
            <span>Explore All Products</span>
            <ArrowRight size={16} />
          </Link>
          <Link
            to="/contact"
            className="w-full sm:w-auto inline-flex items-center justify-center border border-[#D3B58B] bg-transparent hover:bg-white hover:text-[#292824] text-white font-semibold py-3.5 px-8 rounded-full transition-all"
          >
            Contact Export Desk
          </Link>
        </div>
      </div>
    </section>
  );
};

export default CTA;