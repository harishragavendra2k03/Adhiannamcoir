import React from 'react';
import { Link } from 'react-router-dom';

const FeaturedBlog = ({ article }) => {
  if (!article) return null;
  return (
    <div className="border border-[#E4D6C2] rounded-2xl p-6 mb-8 bg-[#FAF6F0] shadow-sm">
      <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#A95332]">
        Featured Article
      </span>
      <h3
        style={{ fontFamily: '"Playfair Display", Georgia, serif' }}
        className="text-2xl font-bold mt-2 mb-2 text-[#292824]"
      >
        <Link to={`/blog/${article.slug}`} className="hover:text-[#A95332] transition-colors">
          {article.title}
        </Link>
      </h3>
      <p className="text-[#5E5B53] text-sm sm:text-base leading-relaxed mb-4">
        {article.description}
      </p>
      <Link
        to={`/blog/${article.slug}`}
        className="text-[#A95332] hover:text-[#8C4024] font-semibold text-sm inline-flex items-center gap-1 transition-colors"
      >
        Read Full Article &rarr;
      </Link>
    </div>
  );
};

export default FeaturedBlog;
