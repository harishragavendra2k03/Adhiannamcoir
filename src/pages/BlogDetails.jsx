import React, { useState } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import { motion, useReducedMotion } from 'framer-motion'
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  CheckCircle2,
  ChevronRight,
  Clock,
  Copy,
  Factory,
  Globe2,
  Leaf,
  Mail,
  MessageCircle,
  Share2,
  ShieldCheck,
  Sparkles,
} from 'lucide-react'
import { blogData } from '../data/blogData'

export default function BlogDetails() {
  const { slug } = useParams()
  const navigate = useNavigate()
  const prefersReducedMotion = useReducedMotion()
  const [copied, setCopied] = useState(false)

  // Find the current article by slug
  const article = blogData.find((a) => a.slug === slug)

  // Copy article link handler
  const handleCopyLink = () => {
    if (navigator?.clipboard) {
      navigator.clipboard.writeText(window.location.href)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    }
  }

  // If article not found
  if (!article) {
    return (
      <main className="min-h-[70vh] bg-[#F5EFE5] text-[#292824] flex items-center justify-center py-20 px-4">
        <div className="max-w-md w-full bg-white rounded-3xl border border-[#E4D6C2] p-8 text-center shadow-sm">
          <div className="w-16 h-16 mx-auto rounded-2xl bg-[#FAF6F0] border border-[#E4D6C2] flex items-center justify-center text-[#A95332] mb-4">
            <Leaf size={28} />
          </div>
          <h1
            style={{ fontFamily: '"Playfair Display", Georgia, serif' }}
            className="text-2xl sm:text-3xl font-bold text-[#292824]"
          >
            Article Not Found
          </h1>
          <p className="mt-3 text-sm text-[#5E5B53] leading-relaxed">
            The article you are looking for may have been updated, moved, or is temporarily unavailable.
          </p>
          <div className="mt-6 flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              to="/blog"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#A95332] px-6 py-3 text-sm font-semibold text-white hover:bg-[#8C4024] transition-all shadow-sm"
            >
              <ArrowLeft size={16} />
              <span>Back to All Articles</span>
            </Link>
          </div>
        </div>
      </main>
    )
  }

  // Related articles (articles from same category or next articles, excluding current)
  const relatedArticles = blogData
    .filter((a) => a.id !== article.id)
    .slice(0, 3)

  return (
    <main className="overflow-hidden bg-[#F5EFE5] text-[#292824]">
      {/* ==============================================================
          1. HEADER & BREADCRUMB SECTION
          ============================================================== */}
      <section className="relative isolate overflow-hidden bg-[#292824] pb-16 pt-32 text-white sm:pb-20 sm:pt-36">
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top_right,rgba(169,83,50,0.25),transparent_60%)]"
        />

        <div className="mx-auto max-w-4xl px-5 sm:px-8 lg:px-10">
          {/* Breadcrumb Navigation */}
          <nav aria-label="Breadcrumb" className="mb-6">
            <ol className="flex flex-wrap items-center gap-2 text-xs text-white/70">
              <li>
                <Link to="/" className="hover:text-[#D3B58B] transition-colors">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">
                <ChevronRight size={13} className="text-white/40" />
              </li>
              <li>
                <Link to="/blog" className="hover:text-[#D3B58B] transition-colors">
                  Blog
                </Link>
              </li>
              <li aria-hidden="true">
                <ChevronRight size={13} className="text-white/40" />
              </li>
              <li aria-current="page" className="text-white font-medium truncate max-w-[200px] sm:max-w-xs">
                {article.title}
              </li>
            </ol>
          </nav>

          {/* Category Pill */}
          <div className="inline-flex items-center gap-2 rounded-full border border-[#D3B58B]/35 bg-[#D3B58B]/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#D3B58B] backdrop-blur-md">
            <Sparkles size={12} />
            <span>{article.category}</span>
          </div>

          {/* Article Title */}
          <h1
            style={{ fontFamily: '"Playfair Display", Georgia, serif' }}
            className="mt-4 text-3xl sm:text-4xl lg:text-5xl font-bold leading-[1.18] text-white"
          >
            {article.title}
          </h1>

          {/* Metadata Bar */}
          <div className="mt-6 flex flex-wrap items-center gap-4 text-xs sm:text-sm text-white/75 border-t border-white/10 pt-4">
            <span className="flex items-center gap-1.5">
              <Clock size={15} className="text-[#D3B58B]" />
              <span>{article.readingTime || '5 min read'}</span>
            </span>

            {article.date && (
              <span className="flex items-center gap-1.5">
                <Calendar size={15} className="text-[#D3B58B]" />
                <span>{article.date}</span>
              </span>
            )}

            <span className="flex items-center gap-1.5">
              <Factory size={15} className="text-[#D3B58B]" />
              <span>{article.author || 'Adhi Annam Research Desk'}</span>
            </span>

            {/* Quick Share / Copy link */}
            <button
              type="button"
              onClick={handleCopyLink}
              className="ml-auto inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs text-white hover:bg-white/20 transition-colors"
              title="Copy article link"
              aria-label="Copy link to clipboard"
            >
              {copied ? (
                <>
                  <CheckCircle2 size={13} className="text-[#D3B58B]" />
                  <span>Link Copied!</span>
                </>
              ) : (
                <>
                  <Share2 size={13} />
                  <span>Share</span>
                </>
              )}
            </button>
          </div>
        </div>
      </section>

      {/* ==============================================================
          2. FEATURED IMAGE
          ============================================================== */}
      <section className="relative -mt-8 sm:-mt-12 px-5 sm:px-8">
        <div className="mx-auto max-w-4xl">
          <div className="aspect-[16/9] overflow-hidden rounded-3xl border border-[#E4D6C2] bg-white shadow-xl">
            <img
              src={article.image}
              alt={article.title}
              className="h-full w-full object-cover"
              onError={(e) => {
                e.target.onerror = null
                e.target.src =
                  'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&w=1600&q=80'
              }}
            />
          </div>
          <p className="mt-2 text-right text-[11px] text-[#5E5B53]">
            Manufactured and photographed at Adhi Annam Coir Comforts, Pollachi
          </p>
        </div>
      </section>

      {/* ==============================================================
          3. ARTICLE BODY CONTENT
          ============================================================== */}
      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-4xl px-5 sm:px-8">
          <div className="grid gap-10 lg:grid-cols-12">
            {/* Main Content Column */}
            <article className="lg:col-span-8 bg-white rounded-3xl border border-[#E4D6C2] p-6 sm:p-10 shadow-sm space-y-6">
              {/* Executive Summary Callout */}
              {article.description && (
                <div className="rounded-2xl border-l-4 border-[#A95332] bg-[#FAF6F0] p-5">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#A95332] mb-1">
                    Key Summary
                  </p>
                  <p className="text-sm sm:text-base font-medium leading-relaxed text-[#292824]">
                    {article.description}
                  </p>
                </div>
              )}

              {/* HTML or Rich Content Body */}
              <div
                className="prose prose-stone max-w-none text-[#5E5B53] text-sm sm:text-base leading-relaxed
                  [&>h2]:font-serif [&>h2]:text-2xl [&>h2]:font-bold [&>h2]:text-[#292824] [&>h2]:mt-8 [&>h2]:mb-3
                  [&>h3]:font-serif [&>h3]:text-xl [&>h3]:font-semibold [&>h3]:text-[#292824] [&>h3]:mt-6 [&>h3]:mb-2
                  [&>p]:mb-4 [&>p]:leading-7
                  [&>ul]:list-disc [&>ul]:pl-5 [&>ul]:mb-4 [&>ul]:space-y-2
                  [&>strong]:text-[#292824]
                  [&>em]:text-[#A95332]"
                dangerouslySetInnerHTML={{ __html: article.content }}
              />

              {/* Manufacturing Footnote */}
              <div className="mt-10 pt-6 border-t border-[#E4D6C2] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-center gap-2 text-xs text-[#5E5B53]">
                  <ShieldCheck size={16} className="text-[#A95332]" />
                  <span>Verified by Adhi Annam Quality Control Team</span>
                </div>
                <Link
                  to="/blog"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#A95332] hover:text-[#8C4024] transition-colors"
                >
                  <ArrowLeft size={14} />
                  <span>Back to Blog List</span>
                </Link>
              </div>
            </article>

            {/* Sidebar Column */}
            <aside className="lg:col-span-4 space-y-6">
              {/* Commercial Enquiry Card */}
              <div className="rounded-3xl border border-[#E4D6C2] bg-[#FAF6F0] p-6 shadow-sm">
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#A95332]">
                  Direct Factory Enquiry
                </span>
                <h3
                  style={{ fontFamily: '"Playfair Display", Georgia, serif' }}
                  className="mt-2 text-xl font-bold text-[#292824]"
                >
                  Interested in this product?
                </h3>
                <p className="mt-2 text-xs sm:text-sm text-[#5E5B53] leading-relaxed">
                  Connect with our export desk in Pollachi for container volumes, FOB/CIF pricing, and custom specifications.
                </p>
                <div className="mt-5 space-y-2.5">
                  <Link
                    to="/contact"
                    className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#A95332] px-4 py-3 text-xs font-semibold text-white transition-all hover:bg-[#8C4024] shadow-sm"
                  >
                    <span>Request Quotation</span>
                    <ArrowRight size={14} />
                  </Link>
                  <a
                    href={`https://wa.me/919566294433?text=Hello%20Adhi%20Annam%2C%20I%20am%20reading%20your%20article%20on%20${encodeURIComponent(article.title)}%20and%20would%20like%20more%20information.`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex w-full items-center justify-center gap-2 rounded-xl border border-[#E4D6C2] bg-white px-4 py-3 text-xs font-semibold text-[#292824] transition-all hover:border-[#25D366] hover:bg-[#25D366]/10"
                  >
                    <MessageCircle size={15} className="text-[#25D366]" />
                    <span>WhatsApp Sales Desk</span>
                  </a>
                </div>
              </div>

              {/* Manufacturing Facility Info Card */}
              <div className="rounded-3xl border border-[#E4D6C2] bg-white p-6 shadow-sm">
                <h4
                  style={{ fontFamily: '"Playfair Display", Georgia, serif' }}
                  className="text-lg font-bold text-[#292824]"
                >
                  Pollachi Manufacturing Base
                </h4>
                <p className="mt-2 text-xs text-[#5E5B53] leading-relaxed">
                  Located in South India's primary coconut belt, Adhi Annam exports needlefelt coir, rubberized sheets, and molded packaging to over 15 countries worldwide.
                </p>
                <div className="mt-4 pt-3 border-t border-[#E4D6C2] flex items-center gap-2 text-[11px] font-semibold text-[#A95332]">
                  <Globe2 size={14} />
                  <span>ISO 9001:2015 &amp; 14001:2015 Certified</span>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* ==============================================================
          4. RELATED ARTICLES SECTION
          ============================================================== */}
      {relatedArticles.length > 0 && (
        <section className="bg-white border-t border-[#E4D6C2] py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
              <div>
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#A95332]">
                  Continue Reading
                </span>
                <h2
                  style={{ fontFamily: '"Playfair Display", Georgia, serif' }}
                  className="mt-1 text-2xl sm:text-3xl font-bold text-[#292824]"
                >
                  Related Articles &amp; Insights
                </h2>
              </div>
              <Link
                to="/blog"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#A95332] hover:text-[#8C4024] transition-colors"
              >
                <span>Browse All Articles</span>
                <ChevronRight size={14} />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {relatedArticles.map((rel) => (
                <article
                  key={rel.id}
                  className="group rounded-2xl border border-[#E4D6C2] bg-[#FAF6F0] overflow-hidden shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#A95332]/50 hover:shadow-md flex flex-col justify-between"
                >
                  <div>
                    <div className="aspect-[16/10] overflow-hidden bg-[#E4D6C2]">
                      <img
                        src={rel.image}
                        alt={rel.title}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                        loading="lazy"
                        onError={(e) => {
                          e.target.onerror = null
                          e.target.src =
                            'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&w=800&q=80'
                        }}
                      />
                    </div>
                    <div className="p-5">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-[#A95332]">
                        {rel.category}
                      </span>
                      <h3
                        style={{ fontFamily: '"Playfair Display", Georgia, serif' }}
                        className="mt-2 text-lg font-bold text-[#292824] line-clamp-2 group-hover:text-[#A95332] transition-colors"
                      >
                        <Link to={`/blog/${rel.slug}`}>{rel.title}</Link>
                      </h3>
                      <p className="mt-2 text-xs text-[#5E5B53] line-clamp-2">
                        {rel.description}
                      </p>
                    </div>
                  </div>

                  <div className="p-5 pt-0 border-t border-[#E4D6C2]/60 mt-4 flex items-center justify-between text-xs">
                    <span className="text-[#5E5B53]">{rel.readingTime || '5 min'}</span>
                    <Link
                      to={`/blog/${rel.slug}`}
                      className="font-semibold text-[#A95332] group-hover:text-[#8C4024] inline-flex items-center gap-1 transition-colors"
                    >
                      <span>Read More</span>
                      <ArrowRight size={12} className="transition-transform group-hover:translate-x-0.5" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}
    </main>
  )
}
