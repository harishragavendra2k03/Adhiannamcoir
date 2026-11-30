import React from 'react';
import { Link } from 'react-router-dom';

const FeaturedArticle = ({ article }) => {
  if (!article) return null;
  return (
    <section className="bg-white rounded-2xl border border-[#E4D6C2] shadow-sm overflow-hidden mb-8">
      <div className="relative">
        <img
          src={article.image}
          alt={article.title}
          className="w-full h-64 object-cover"
          onError={(e) => (e.target.src = '/images/about/gallery/coirproducts.avif')}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#292824]/90 via-[#292824]/40 to-transparent" />
        <div className="absolute bottom-4 left-4 right-4 text-white">
          <h2
            style={{ fontFamily: '"Playfair Display", Georgia, serif' }}
            className="text-2xl md:text-3xl font-bold mb-1 hover:text-[#D3B58B] transition-colors"
          >
            <Link to={`/blog/${article.slug}`}>{article.title}</Link>
          </h2>
          <p className="text-xs uppercase tracking-wider text-[#D3B58B]">
            {article.readingTime} • {article.category}
          </p>
        </div>
      </div>
      <div className="p-6">
        <p className="text-[#5E5B53] text-sm leading-relaxed mb-4 line-clamp-3">
          {article.description}
        </p>
        <Link
          to={`/blog/${article.slug}`}
          className="inline-block text-[#A95332] hover:text-[#8C4024] font-semibold text-sm transition-colors"
        >
          Read Full Article &rarr;
        </Link>
      </div>
    </section>
  );
};

export default FeaturedArticle;
