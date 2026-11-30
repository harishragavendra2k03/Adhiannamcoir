import React, { useState } from 'react';
import { blogData } from '../data/blogData';
import FeaturedBlog from '../Components/blog/FeaturedBlog';
import BlogCard from '../Components/blog/BlogCard';
import { motion, useReducedMotion } from "framer-motion"
import {
  ArrowRight,
  ChevronRight,
} from "lucide-react"
import { Link } from "react-router-dom"

const images = {
  hero: "https://static.wixstatic.com/media/d79127_c450c39e7c8247778750c4b1108fec67~mv2.png",
}

const revealUp = (prefersReducedMotion, delay = 0) => ({
  initial: prefersReducedMotion ? false : { opacity: 0, y: 20 },
  whileInView: prefersReducedMotion ? undefined : { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.18 },
  transition: {
    duration: 0.65,
    delay,
    ease: [0.22, 1, 0.36, 1],
  },
})

const Blog = () => {
  const prefersReducedMotion = useReducedMotion()
  const [page, setPage] = useState(0);

  const pageSize = 3;

  const [featured, ...others] = blogData;

  const paginated = others.slice(
    page * pageSize,
    (page + 1) * pageSize
  );

  return (
    <main className="min-h-screen bg-[#F5EFE5] text-[#292824]">
      {/* Hero Section */}
      <section
        aria-labelledby="blog-hero-heading"
        className="relative isolate flex min-h-[540px] items-end overflow-hidden bg-[#292824] pb-16 pt-32 text-white sm:min-h-[600px] sm:pb-20 lg:min-h-[640px]"
      >
        <motion.img
          src={images.hero}
          alt=""
          aria-hidden="true"
          initial={prefersReducedMotion ? false : { scale: 1.04 }}
          animate={prefersReducedMotion ? undefined : { scale: 1 }}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
          fetchPriority="high"
          className="absolute inset-0 -z-20 h-full w-full object-cover object-center"
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#292824]/95 via-[#292824]/80 to-[#292824]/40" />
        <div className="absolute inset-x-0 bottom-0 -z-10 h-40 bg-gradient-to-t from-[#292824]/40 to-transparent" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(169,83,50,0.22),transparent_60%)]" />

        <motion.div
          {...revealUp(prefersReducedMotion)}
          className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10"
        >
          <nav aria-label="Breadcrumb" className="mb-9">
            <ol className="flex items-center gap-2 text-sm text-white/75">
              <li>
                <Link to="/" className="transition-colors hover:text-[#D3B58B]">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">
                <ChevronRight size={14} />
              </li>
              <li aria-current="page" className="text-white font-medium">
                Blog
              </li>
            </ol>
          </nav>

          <p className="mb-5 text-[11px] font-semibold uppercase tracking-[0.25em] text-[#D3B58B] sm:text-xs">
            INSIGHTS <span className="px-2 text-white/55">|</span>{" "}
            INNOVATION <span className="px-2 text-white/55">|</span>{" "}
            SUSTAINABILITY
          </p>
          <h1
            id="blog-hero-heading"
            style={{ fontFamily: '"Playfair Display", Georgia, serif' }}
            className="max-w-5xl text-4xl leading-[1.08] tracking-[-0.02em] sm:text-6xl lg:text-7xl"
          >
            Inspiring Ideas. Sharing Stories. Shaping a Greener Future.
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-7 text-white/85 sm:text-lg sm:leading-8">
            Explore the latest industry insights, innovative coir solutions, product highlights and sustainability stories from Adhi Annam Coir, showcasing how natural fibres and responsible practices are creating a more sustainable tomorrow.
          </p>
          <a
            href="#blog-content"
            className="group mt-8 inline-flex min-h-12 items-center gap-3 rounded-full border border-white/35 bg-white/10 px-6 py-3 text-sm font-semibold text-white backdrop-blur-sm transition-all hover:border-white hover:bg-[#A95332] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
          >
            Explore articles
            <ArrowRight
              size={17}
              aria-hidden="true"
              className="transition-transform group-hover:translate-x-1"
            />
          </a>
        </motion.div>
        <div
          aria-hidden="true"
          className="absolute bottom-10 right-8 hidden h-24 w-24 rounded-full border border-[#D3B58B]/40 lg:block"
        />
      </section>

      {/* Blog Header */}
      <section id="blog-content" className="py-16 px-4 text-center">
        <span className="text-xs font-semibold uppercase tracking-[0.25em] text-[#A95332]">
          Adhi Annam Insights
        </span>
        <h2
          style={{ fontFamily: '"Playfair Display", Georgia, serif' }}
          className="mt-2 text-3xl sm:text-4xl md:text-5xl font-bold text-[#292824]"
        >
          Our Blog &amp; Articles
        </h2>

        <p className="mt-4 max-w-2xl mx-auto text-sm sm:text-base text-[#5E5B53] leading-relaxed">
          Stay up-to-date with the latest news, product highlights
          and sustainability stories from Adhi Annam Coir.
        </p>
      </section>

      {/* Featured Blog */}
      {featured && (
        <section className="max-w-6xl mx-auto px-4 mb-10">
          <FeaturedBlog article={featured} />
        </section>
      )}

      {/* Blog List */}
      <section className="max-w-6xl mx-auto px-4 pb-16">
        <div className="flex flex-col gap-8">
          {paginated.map((article) => (
            <BlogCard article={article} key={article.id} />
          ))}
        </div>

        {/* Pagination */}
        <div className="flex justify-center items-center gap-4 mt-12">
          <button
            onClick={() => setPage((prev) => Math.max(0, prev - 1))}
            disabled={page === 0}
            className="
              px-6 py-3
              bg-[#292824]
              text-white
              rounded-xl
              text-sm font-semibold
              disabled:opacity-40
              disabled:cursor-not-allowed
              hover:bg-[#A95332]
              transition-all
              shadow-sm
            "
          >
            Previous
          </button>

          <span className="text-xs font-semibold uppercase tracking-wider text-[#5E5B53]">
            Page {page + 1}
          </span>

          <button
            onClick={() => setPage((prev) => prev + 1)}
            disabled={(page + 1) * pageSize >= others.length}
            className="
              px-6 py-3
              bg-[#A95332]
              text-white
              rounded-xl
              text-sm font-semibold
              disabled:opacity-40
              disabled:cursor-not-allowed
              hover:bg-[#8C4024]
              transition-all
              shadow-sm
            "
          >
            Next
          </button>
        </div>
      </section>

      {/* Footer Spacing */}
      <div className="h-12"></div>
    </main>
  );
};

export default Blog;
