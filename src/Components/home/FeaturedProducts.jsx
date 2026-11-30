import React from 'react';
import { Link } from 'react-router-dom';
import { homeData } from '../../data/homeData';
import { ArrowUpRight } from 'lucide-react';

const FeaturedProducts = () => {
  const { products } = homeData;
  return (
    <section className="py-20 bg-[#292824] text-[#F5EFE5]">
      <div className="container mx-auto px-5 sm:px-8 lg:px-12">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="text-xs font-semibold uppercase tracking-[0.25em] text-[#D3B58B]">
            Premium Catalogue
          </span>
          <h2
            style={{ fontFamily: '"Playfair Display", Georgia, serif' }}
            className="text-3xl sm:text-4xl lg:text-5xl font-normal mt-3 text-white"
          >
            Our Product Range
          </h2>
          <p className="mt-4 text-sm sm:text-base text-[#F5EFE5]/80 font-light">
            Engineered natural fibre solutions manufactured to international standards.
          </p>
        </div>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((p) => (
            <Link
              key={p.title}
              to={p.link}
              className="group block bg-[#1f1e1b] rounded-2xl border border-[#D3B58B]/25 overflow-hidden transition-all duration-300 hover:border-[#A95332] hover:-translate-y-1.5 hover:shadow-2xl"
            >
              <div className="relative aspect-[16/10] overflow-hidden bg-[#292824]">
                <img
                  src={p.img}
                  alt={p.title}
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-108"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#292824]/80 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                <div className="absolute bottom-3 right-3 rounded-full bg-white/90 p-2 text-[#292824] opacity-0 transition-all duration-300 group-hover:opacity-100 group-hover:translate-x-0">
                  <ArrowUpRight size={16} className="text-[#A95332]" />
                </div>
              </div>
              <div className="p-6">
                <h3
                  style={{ fontFamily: '"Playfair Display", Georgia, serif' }}
                  className="text-xl font-medium text-white group-hover:text-[#D3B58B] transition-colors"
                >
                  {p.title}
                </h3>
                <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-[#A95332] group-hover:text-[#D3B58B]">
                  Explore Details &rarr;
                </span>
              </div>
            </Link>
          ))}
        </div>

        <div className="text-center mt-12">
          <Link
            to="/products"
            className="inline-flex items-center gap-2 rounded-full border border-[#D3B58B] px-8 py-3.5 text-sm font-semibold text-[#F5EFE5] transition-all hover:bg-[#A95332] hover:border-[#A95332] hover:text-white"
          >
            <span>View Full Product Directory</span>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default FeaturedProducts;