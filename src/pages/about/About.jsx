import React from 'react';
import { motion, useReducedMotion } from "framer-motion";
import Hero from '../../Components/about/Hero';
import Intro from '../../Components/about/Intro';
import Stats from '../../Components/about/Stats';
import Gallery from '../../Components/about/Gallery';
import VisionMission from '../../Components/about/VisionMission';
import Team from '../../Components/about/Team';
import CTA from '../../Components/about/CTA';
import Certifications from '../../Components/about/Certifications';
import {
  ArrowRight,
  ChevronRight,
  Sparkles,
} from "lucide-react";
import { Link } from "react-router-dom";

const images = {
  hero: "https://static.wixstatic.com/media/d79127_c450c39e7c8247778750c4b1108fec67~mv2.png",
};

const revealUp = (prefersReducedMotion, delay = 0) => ({
  initial: prefersReducedMotion ? false : { opacity: 0, y: 20 },
  whileInView: prefersReducedMotion ? undefined : { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.18 },
  transition: {
    duration: 0.65,
    delay,
    ease: [0.22, 1, 0.36, 1],
  },
});

const About = () => {
  const prefersReducedMotion = useReducedMotion();
  return (
    <main className="bg-[#F5EFE5] text-[#292824] overflow-hidden">
      {/* About Hero Section */}
      <section
        aria-labelledby="about-hero-heading"
        className="relative isolate flex min-h-[580px] items-end overflow-hidden bg-[#292824] pb-16 pt-36 text-white sm:min-h-[640px] sm:pb-20 lg:min-h-[680px]"
      >
        <motion.img
          src={images.hero}
          alt="Adhi Annam Coir Facility"
          aria-hidden="true"
          initial={prefersReducedMotion ? false : { scale: 1.05 }}
          animate={prefersReducedMotion ? undefined : { scale: 1 }}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
          fetchPriority="high"
          className="absolute inset-0 -z-20 h-full w-full object-cover object-center"
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#292824]/95 via-[#292824]/80 to-[#A95332]/45" />
        <div className="absolute inset-x-0 bottom-0 -z-10 h-40 bg-gradient-to-t from-[#292824]/80 to-transparent" />

        <motion.div
          {...revealUp(prefersReducedMotion)}
          className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10"
        >
          <nav aria-label="Breadcrumb" className="mb-8">
            <ol className="flex items-center gap-2 text-xs uppercase tracking-widest text-[#D3B58B]">
              <li>
                <Link to="/" className="transition-colors hover:text-white">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">
                <ChevronRight size={13} className="text-white/40" />
              </li>
              <li aria-current="page" className="text-white">
                About Us
              </li>
            </ol>
          </nav>

          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#D3B58B]/40 bg-[#D3B58B]/15 px-4 py-1.5 backdrop-blur-md">
            <Sparkles size={14} className="text-[#D3B58B]" />
            <span className="text-[11px] font-semibold uppercase tracking-[0.25em] text-[#F5EFE5] sm:text-xs">
              OUR HERITAGE • OUR PURPOSE • OUR PROMISE
            </span>
          </div>

          <h1
            id="about-hero-heading"
            style={{ fontFamily: '"Playfair Display", Georgia, serif' }}
            className="max-w-5xl text-4xl leading-[1.08] tracking-[-0.02em] sm:text-6xl lg:text-7xl font-normal text-white"
          >
            Rooted in Nature. Driven by Innovation. <br className="hidden sm:inline" />
            <span className="text-[#D3B58B]">Committed to Global Excellence.</span>
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-7 text-[#F5EFE5]/90 sm:text-lg sm:leading-8 font-light">
            Discover the journey of Adhi Annam Coir, where renewable coconut fibres meet state-of-the-art engineering. Established in 2007 in Pollachi, Tamil Nadu, we deliver high-value, biodegradable natural fibre solutions for international industries.
          </p>

          <div className="mt-8">
            <Link
              to="/contact"
              className="group inline-flex min-h-12 items-center gap-2.5 rounded-full bg-[#A95332] px-7 py-3 text-sm font-semibold text-white shadow-md transition-all hover:bg-[#8C4024] hover:shadow-lg"
            >
              <span>Connect with Management</span>
              <ArrowRight
                size={17}
                aria-hidden="true"
                className="transition-transform group-hover:translate-x-1"
              />
            </Link>
          </div>
        </motion.div>

        <div
          aria-hidden="true"
          className="absolute bottom-10 right-8 hidden h-24 w-24 rounded-full border border-[#D3B58B]/40 lg:block pointer-events-none"
        />
      </section>

      {/* About Sections */}
      <Intro />
      <Stats />
      <Hero />
      <VisionMission />
      <Certifications />
      <Gallery />
      <Team />
      <CTA />
    </main>
  );
};

export default About;