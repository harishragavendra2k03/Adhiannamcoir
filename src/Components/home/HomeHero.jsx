// HomeHero component – Terracotta & Ivory theme
import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

const HomeHero = () => {
  const prefersReducedMotion = useReducedMotion();
  return (
    <section
      aria-labelledby="home-hero-heading"
      className="relative isolate flex min-h-[590px] items-end overflow-hidden bg-[#292824] text-[#F5EFE5] sm:min-h-[660px] lg:min-h-[720px]"
    >
      {/* Background image */}
      <motion.img
        src="https://static.wixstatic.com/media/d79127_c450c39e7c8247778750c4b1108fec67~mv2.png"
        alt="Natural Coir Fibre Manufacturing"
        aria-hidden="true"
        initial={prefersReducedMotion ? false : { scale: 1.05 }}
        animate={prefersReducedMotion ? undefined : { scale: 1 }}
        transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
        className="absolute inset-0 -z-20 h-full w-full object-cover object-center"
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#292824]/95 via-[#292824]/75 to-[#A95332]/45" />
      <div className="absolute inset-x-0 bottom-0 -z-10 h-40 bg-gradient-to-t from-[#292824]/60 to-transparent" />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.18 }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10 pb-16 pt-32 sm:pb-20"
      >
        <nav aria-label="Breadcrumb" className="mb-8">
          <ol className="flex items-center gap-2 text-sm text-[#F5EFE5]/75">
            <li>
              <Link to="/" className="transition-colors hover:text-[#D3B58B]">Home</Link>
            </li>
          </ol>
        </nav>
        <p className="mb-4 text-[11px] font-semibold uppercase tracking-[0.25em] text-[#D3B58B] sm:text-xs">
          NATURAL FIBRE • INTERNATIONAL EXPORT EXCELLENCE
        </p>
        <h1
          id="home-hero-heading"
          style={{ fontFamily: '"Playfair Display", Georgia, serif' }}
          className="max-w-5xl text-4xl leading-[1.08] tracking-[-0.02em] sm:text-6xl lg:text-7xl text-white font-normal"
        >
          Nature's Strength. Crafted for Global Industry.
        </h1>
        <p className="mt-6 max-w-2xl text-base leading-7 text-[#F5EFE5]/90 sm:text-lg sm:leading-8 font-light">
          Discover premium coir products crafted from natural coconut fibres in Pollachi, India. Combining traditional expertise with advanced manufacturing for sustainable international markets.
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-4">
          <Link
            to="/products"
            className="group inline-flex min-h-12 items-center gap-2.5 rounded-full bg-[#A95332] px-7 py-3 text-sm font-semibold text-white shadow-md transition-all hover:bg-[#8C4024] hover:shadow-lg hover:-translate-y-0.5"
          >
            Explore Our Products
            <ArrowRight size={17} aria-hidden="true" className="transition-transform group-hover:translate-x-1" />
          </Link>
          <Link
            to="/contact"
            className="inline-flex min-h-12 items-center gap-2 rounded-full border border-[#D3B58B]/50 bg-white/10 backdrop-blur-sm px-6 py-3 text-sm font-semibold text-[#F5EFE5] transition-all hover:bg-white hover:text-[#292824]"
          >
            Request Quotation
          </Link>
        </div>
      </motion.div>
    </section>
  );
};

export default HomeHero;