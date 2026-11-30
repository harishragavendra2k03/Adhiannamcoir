import React from 'react';
import { Link } from 'react-router-dom';

const BlogCTA = () => (
  <section className="bg-[#FAF6F0] border border-[#E4D6C2] text-center py-12 px-6 mt-12 rounded-3xl">
    <h2
      style={{ fontFamily: '"Playfair Display", Georgia, serif' }}
      className="text-2xl sm:text-3xl font-semibold mb-4 text-[#292824]"
    >
      Ready to explore our sustainable solutions?
    </h2>
    <p className="mb-6 max-w-xl mx-auto text-sm sm:text-base text-[#5E5B53]">
      Contact us or browse our product range to find the perfect coir product for your needs.
    </p>
    <div className="flex flex-wrap justify-center gap-4">
      <Link
        to="/products"
        className="bg-[#A95332] hover:bg-[#8C4024] text-white font-medium py-3 px-6 rounded-xl transition-all shadow-sm"
      >
        View Products
      </Link>
      <Link
        to="/contact"
        className="bg-[#292824] hover:bg-[#1f1e1b] text-white font-medium py-3 px-6 rounded-xl transition-all shadow-sm"
      >
        Contact Us
      </Link>
    </div>
  </section>
);

export default BlogCTA;
