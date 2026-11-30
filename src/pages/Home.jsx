import React from "react";
import { blogData } from "../data/blogData";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  CheckCircle2,
  Factory,
  Globe2,
  Layers,
  Package,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { Link } from "react-router-dom";

const images = {
  hero: "https://static.wixstatic.com/media/d79127_c450c39e7c8247778750c4b1108fec67~mv2.png",
  banner: "https://static.wixstatic.com/media/d79127_c450c39e7c8247778750c4b1108fec67~mv2.png",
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

const Home = () => {
  const prefersReducedMotion = useReducedMotion();
  const latestBlogs = blogData.slice(0, 3);

  const products = [
    {
      title: "Coir Packaging",
      img: "/images/about/gallery/coir_packaging.avif",
      link: "/products/coir-packaging",
      tag: "ISPM-15 Exempt",
    },
    {
      title: "Coir Filtration",
      img: "/Coir%20Foam%20Block.avif",
      link: "/products/coir-filtration",
      tag: "Industrial Grade",
    },
    {
      title: "Coir Interior Panels",
      img: "/Coir%20wood%20box.avif",
      link: "/products/coir-interior-panels",
      tag: "Acoustic & Thermal",
    },
    {
      title: "Coir Scrubbers",
      img: "/coir%20void%20fillers.avif",
      link: "/products/coir-scrubbers",
      tag: "100% Plastic-Free",
    },
    {
      title: "Coir Horticulture",
      img: "/coir%20bubble%20wrap.avif",
      link: "/products/coir-horticulture",
      tag: "Bio-Degradable",
    },
    {
      title: "Other Coir Products",
      img: "/Coir%20Fitted%20Cushioning-2.avif",
      link: "/products",
      tag: "Custom Solutions",
    },
  ];

  const exportHighlights = [
    {
      icon: Globe2,
      title: "International Export Standard",
      description: "Direct container shipments through Cochin and Tuticorin seaports with complete customs documentation.",
    },
    {
      icon: ShieldCheck,
      title: "ISO 9001 & 14001 Audited",
      description: "Stringent quality management ensuring uniform fiber density, low moisture, and dimensional precision.",
    },
    {
      icon: Package,
      title: "ISPM-15 Quarantine Exempt",
      description: "Molded coir crating and pads require zero heat treatment or chemical fumigation worldwide.",
    },
    {
      icon: Factory,
      title: "Pollachi Facility Advantage",
      description: "Rooted in India's coconut capital for year-round prime quality coconut raw material.",
    },
  ];

  return (
    <main className="bg-[#F5EFE5] text-[#292824] overflow-hidden">
      {/* ====================================================================
          1. HERO SECTION – PREMIUM EARTHY TERRACOTTA & CHARCOAL
          ==================================================================== */}
      <section
        aria-labelledby="home-hero-heading"
        className="relative isolate flex min-h-[620px] items-end overflow-hidden bg-[#292824] pb-16 pt-36 text-white sm:min-h-[680px] sm:pb-24 lg:min-h-[740px]"
      >
        <motion.img
          src={images.hero}
          alt="Natural Coir Fibre Manufacturing Facility"
          aria-hidden="true"
          initial={prefersReducedMotion ? false : { scale: 1.05 }}
          animate={prefersReducedMotion ? undefined : { scale: 1 }}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
          fetchPriority="high"
          className="absolute inset-0 -z-20 h-full w-full object-cover object-center"
        />
        {/* Terracotta and Charcoal Warm Earthy Gradients */}
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#292824]/95 via-[#292824]/80 to-[#A95332]/40" />
        <div className="absolute inset-x-0 bottom-0 -z-10 h-48 bg-gradient-to-t from-[#292824]/90 to-transparent" />

        <motion.div
          {...revealUp(prefersReducedMotion)}
          className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10"
        >
          {/* Breadcrumb Navigation */}
          <nav aria-label="Breadcrumb" className="mb-7">
            <ol className="flex items-center gap-2 text-xs uppercase tracking-widest text-[#D3B58B]">
              <li>Home</li>
              <li className="text-white/40">/</li>
              <li className="text-white/80">Natural Fibre Manufacturing</li>
            </ol>
          </nav>

          {/* Subtitle Badge */}
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#D3B58B]/40 bg-[#D3B58B]/15 px-4 py-1.5 backdrop-blur-md">
            <Sparkles size={14} className="text-[#D3B58B]" />
            <span className="text-[11px] font-semibold uppercase tracking-[0.25em] text-[#F5EFE5] sm:text-xs">
              NATURAL ORIGINS • GLOBAL EXPORT EXCELLENCE
            </span>
          </div>

          <h1
            id="home-hero-heading"
            style={{ fontFamily: '"Playfair Display", Georgia, serif' }}
            className="max-w-5xl text-4xl leading-[1.08] tracking-[-0.02em] text-white sm:text-6xl lg:text-7xl font-normal"
          >
            Nature's Finest Fibres. <br className="hidden sm:inline" />
            <span className="text-[#D3B58B]">Crafted for Global Industry.</span>
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-7 text-[#F5EFE5]/90 sm:text-lg sm:leading-8 font-light">
            Discover the world of Adhi Annam Coir, where renewable coconut fibres are engineered into high-performance, sustainable solutions for international packaging, filtration, horticulture, and commercial interiors.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <Link
              to="/products"
              className="group inline-flex min-h-12 items-center gap-2.5 rounded-full bg-[#A95332] px-7 py-3.5 text-sm font-semibold text-white shadow-lg transition-all duration-300 hover:bg-[#8C4024] hover:shadow-xl hover:-translate-y-0.5"
            >
              <span>Explore Products</span>
              <ArrowRight
                size={17}
                aria-hidden="true"
                className="transition-transform duration-200 group-hover:translate-x-1"
              />
            </Link>

            <Link
              to="/contact"
              className="inline-flex min-h-12 items-center gap-2 rounded-full border border-[#D3B58B]/60 bg-white/10 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition-all duration-300 hover:bg-[#F5EFE5] hover:text-[#292824]"
            >
              Request Export Quotation
            </Link>
          </div>

          {/* Quick Metrics Strip */}
          <div className="mt-14 grid grid-cols-2 gap-4 border-t border-white/15 pt-8 sm:grid-cols-4 max-w-4xl">
            <div>
              <p className="font-serif text-3xl font-normal text-[#D3B58B]">2007</p>
              <p className="mt-1 text-xs text-[#F5EFE5]/70 uppercase tracking-wider">Established In Pollachi</p>
            </div>
            <div>
              <p className="font-serif text-3xl font-normal text-[#D3B58B]">30+</p>
              <p className="mt-1 text-xs text-[#F5EFE5]/70 uppercase tracking-wider">Global Export Markets</p>
            </div>
            <div>
              <p className="font-serif text-3xl font-normal text-[#D3B58B]">100%</p>
              <p className="mt-1 text-xs text-[#F5EFE5]/70 uppercase tracking-wider">Natural &amp; Biodegradable</p>
            </div>
            <div>
              <p className="font-serif text-3xl font-normal text-[#D3B58B]">ISO</p>
              <p className="mt-1 text-xs text-[#F5EFE5]/70 uppercase tracking-wider">9001 &amp; 14001 Certified</p>
            </div>
          </div>
        </motion.div>

        <div
          aria-hidden="true"
          className="absolute bottom-12 right-12 hidden h-28 w-28 rounded-full border border-[#D3B58B]/30 lg:block pointer-events-none"
        />
      </section>

      {/* ====================================================================
          2. EXPORT HIGHLIGHTS / VALUE PROPOSITION
          ==================================================================== */}
      <section className="py-16 sm:py-20 bg-[#E4D6C2]/35 border-b border-[#E4D6C2]">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {exportHighlights.map((feat) => {
              const IconComp = feat.icon;
              return (
                <div
                  key={feat.title}
                  className="rounded-2xl border border-[#D3B58B]/30 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#A95332]/40 hover:shadow-md"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#A95332] text-white">
                    <IconComp size={22} />
                  </div>
                  <h3
                    style={{ fontFamily: '"Playfair Display", Georgia, serif' }}
                    className="mt-4 text-lg font-medium text-[#292824]"
                  >
                    {feat.title}
                  </h3>
                  <p className="mt-2 text-xs sm:text-sm text-[#5E5B53] leading-relaxed font-light">
                    {feat.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ====================================================================
          3. ABOUT & FACILITY OVERVIEW
          ==================================================================== */}
      <section className="py-20 lg:py-28 bg-[#F5EFE5]">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
            {/* Text Side */}
            <div className="lg:col-span-7">
              <span className="text-xs font-semibold uppercase tracking-[0.25em] text-[#A95332]">
                Premier Indian Coir Manufacturer
              </span>
              <h2
                style={{ fontFamily: '"Playfair Display", Georgia, serif' }}
                className="mt-3 text-3xl sm:text-4xl lg:text-5xl font-normal leading-tight text-[#292824]"
              >
                Pioneering Sustainable Coir Innovation for International Markets
              </h2>
              <p className="mt-6 text-base sm:text-lg leading-relaxed text-[#5E5B53] font-light">
                Adhi Annam Coir Comforts Pvt. Ltd. is a premier manufacturer and exporter of eco-friendly coir solutions. Situated in Pollachi, Tamil Nadu—the heart of India’s coconut producing region—we combine traditional craftsmanship with advanced needlefelt, vulcanized, and molded coir technology.
              </p>
              <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#5E5B53] font-light">
                Our product lines serve international packaging distributors, commercial growers, building contractors, and industrial clients seeking superior bio-based alternatives that eliminate synthetic plastics and support circular supply chains.
              </p>

              <div className="mt-8 flex flex-col sm:flex-row gap-4">
                <Link
                  to="/about"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[#A95332] px-7 py-3 text-sm font-semibold text-white shadow-sm transition-all hover:bg-[#8C4024]"
                >
                  <span>About Our Company</span>
                  <ArrowRight size={16} />
                </Link>
                <Link
                  to="/contact"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-[#D3B58B] bg-white px-7 py-3 text-sm font-semibold text-[#292824] transition-all hover:bg-[#E4D6C2]/40 hover:border-[#A95332]"
                >
                  <span>Connect With Us</span>
                </Link>
              </div>
            </div>

            {/* Visual Side */}
            <div className="lg:col-span-5">
              <div className="relative rounded-3xl border border-[#D3B58B]/40 bg-white p-3 shadow-xl">
                <div className="aspect-[4/3] overflow-hidden rounded-2xl bg-[#E4D6C2]">
                  <img
                    src="/images/about/gallery/About1.avif"
                    alt="Adhi Annam Coir Manufacturing Unit"
                    className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                    loading="lazy"
                    onError={(e) => {
                      e.currentTarget.onerror = null;
                      e.currentTarget.src = images.hero;
                    }}
                  />
                </div>
                <div className="mt-4 flex items-center justify-between px-2 text-xs text-[#5E5B53]">
                  <span className="font-medium text-[#292824]">Pollachi Production Facility</span>
                  <span className="font-semibold text-[#A95332]">100% Eco-Certified</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================================
          4. OUR PRODUCTS SECTION (CHARCOAL LUXURY BACKDROP)
          ==================================================================== */}
      <section className="py-20 md:py-28 bg-[#292824] text-[#F5EFE5] border-y border-[#A95332]/25">
        <div className="container mx-auto px-5 sm:px-8 lg:px-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14 border-b border-[#F5EFE5]/15 pb-8">
            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.25em] text-[#D3B58B]">
                Engineered Collections
              </span>
              <h2
                style={{ fontFamily: '"Playfair Display", Georgia, serif' }}
                className="mt-2 text-3xl md:text-5xl font-normal text-white"
              >
                Our Export Products
              </h2>
            </div>
            <p className="text-sm text-[#F5EFE5]/75 max-w-md font-light">
              Explore high-performance natural coir solutions manufactured to strict international quality standards.
            </p>
          </div>

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {products.map((product) => (
              <Link
                key={product.title}
                to={product.link}
                className="group block bg-[#1f1e1b] rounded-2xl border border-[#D3B58B]/25 overflow-hidden transition-all duration-300 hover:border-[#A95332] hover:-translate-y-1.5 hover:shadow-2xl"
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-[#292824]">
                  <img
                    src={product.img}
                    alt={product.title}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-700 ease-out"
                    onError={(e) => {
                      e.currentTarget.onerror = null;
                      e.currentTarget.src = images.hero;
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#292824]/85 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                  
                  {/* Category Tag */}
                  <span className="absolute top-3 left-3 rounded-full bg-[#292824]/85 px-3 py-1 text-[10px] font-semibold tracking-wider text-[#D3B58B] backdrop-blur-md border border-[#D3B58B]/30">
                    {product.tag}
                  </span>

                  <div className="absolute bottom-3 right-3 rounded-full bg-white/95 p-2 text-[#292824] opacity-0 transition-all duration-300 group-hover:opacity-100">
                    <ArrowUpRight size={16} className="text-[#A95332]" />
                  </div>
                </div>

                <div className="p-6">
                  <h3
                    style={{ fontFamily: '"Playfair Display", Georgia, serif' }}
                    className="text-xl font-normal text-white group-hover:text-[#D3B58B] transition-colors"
                  >
                    {product.title}
                  </h3>
                  <span className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-[#A95332] group-hover:text-[#D3B58B] transition-colors">
                    <span>View Specifications</span>
                    <ArrowRight size={13} />
                  </span>
                </div>
              </Link>
            ))}
          </div>

          <div className="text-center mt-14">
            <Link
              to="/products"
              className="inline-flex items-center gap-2 rounded-full border border-[#D3B58B] px-8 py-3.5 text-sm font-semibold text-[#F5EFE5] transition-all hover:bg-[#A95332] hover:border-[#A95332] hover:text-white"
            >
              <span>Explore All 9 Product Categories</span>
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* ====================================================================
          5. SUSTAINABILITY & CIRCULAR ECONOMY STATEMENT
          ==================================================================== */}
      <section className="relative py-20 bg-[#E4D6C2]/45 border-b border-[#E4D6C2]">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="rounded-3xl border border-[#D3B58B]/50 bg-white p-8 sm:p-12 lg:p-16 shadow-lg flex flex-col lg:flex-row items-center justify-between gap-10">
            <div className="max-w-2xl">
              <span className="inline-block rounded-full bg-[#E4D6C2] px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#A95332]">
                Environmental Responsibility
              </span>
              <h2
                style={{ fontFamily: '"Playfair Display", Georgia, serif' }}
                className="mt-3 text-3xl sm:text-4xl font-normal text-[#292824] leading-tight"
              >
                100% Circular Supply Chains from South India
              </h2>
              <p className="mt-4 text-sm sm:text-base text-[#5E5B53] leading-relaxed font-light">
                Every ton of natural coir utilized replaces fossil fuel synthetic foams and single-use plastics. Partner with Adhi Annam Coir to achieve your corporate ESG goals while ensuring uncompromising performance.
              </p>
            </div>

            <div className="shrink-0 flex flex-col sm:flex-row items-center gap-4 w-full lg:w-auto">
              <Link
                to="/contact"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-[#A95332] px-8 py-3.5 text-sm font-semibold text-white shadow-md transition-all hover:bg-[#8C4024]"
              >
                <span>Request B2B Catalog</span>
                <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================================
          6. LATEST FROM OUR BLOG
          ==================================================================== */}
      <section className="py-20 md:py-28 bg-[#F5EFE5]">
        <div className="container mx-auto px-5 sm:px-8 lg:px-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14 border-b border-[#E4D6C2] pb-6">
            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.25em] text-[#A95332]">
                Insights &amp; Innovations
              </span>
              <h2
                style={{ fontFamily: '"Playfair Display", Georgia, serif' }}
                className="mt-2 text-3xl md:text-4xl font-normal text-[#292824]"
              >
                Latest from Our Blog
              </h2>
            </div>
            <Link
              to="/blog"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#A95332] hover:text-[#8C4024]"
            >
              <span>View All Articles</span>
              <ArrowRight size={14} />
            </Link>
          </div>

          {latestBlogs.length > 0 ? (
            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {latestBlogs.map((article) => (
                <article
                  key={article.id}
                  className="group bg-white rounded-2xl border border-[#E4D6C2] shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col justify-between"
                >
                  <div>
                    <div className="overflow-hidden aspect-[16/10] bg-[#E4D6C2]/40">
                      <img
                        src={article.image}
                        alt={article.title}
                        loading="lazy"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        onError={(e) => {
                          e.currentTarget.onerror = null;
                          e.currentTarget.src = images.hero;
                        }}
                      />
                    </div>

                    <div className="p-6">
                      <span className="inline-block text-xs font-semibold uppercase tracking-wider text-[#A95332] bg-[#FAF6F0] px-3 py-1 rounded-full border border-[#D3B58B]/30">
                        {article.category}
                      </span>

                      <h3
                        style={{ fontFamily: '"Playfair Display", Georgia, serif' }}
                        className="text-xl font-medium mt-3 mb-3 text-[#292824] group-hover:text-[#A95332] transition-colors duration-300 line-clamp-2"
                      >
                        {article.title}
                      </h3>

                      <p className="text-[#5E5B53] text-xs sm:text-sm leading-relaxed line-clamp-3 font-light">
                        {article.description}
                      </p>
                    </div>
                  </div>

                  <div className="px-6 pb-6 pt-2 border-t border-[#E4D6C2]/60">
                    <Link
                      to={`/blog`}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#A95332] group-hover:text-[#8C4024] transition-colors"
                    >
                      <span>Read Full Story</span>
                      <ArrowRight size={14} />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <p className="text-center text-[#5E5B53]">
              No blog articles available at the moment.
            </p>
          )}
        </div>
      </section>
    </main>
  );
};

export default Home;