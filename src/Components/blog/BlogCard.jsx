// BlogCard component for displaying a single blog article in the list view
// Uses Tailwind CSS for styling and matches the design specifications.

import React from "react";
import { Link } from "react-router-dom";

/**
 * Props:
 *  - article: object containing id, slug, title, description, image, date, readingTime, comments (optional), views (optional)
 */
const BlogCard = ({ article }) => {
  const {
    id,
    slug,
    title,
    description,
    image,
    date,
    readingTime,
    comments = 0,
    views = 0,
  } = article;

  return (
    <article
      key={id}
      className="group max-w-5xl mx-auto border border-[#E4D6C2] bg-white rounded-2xl overflow-hidden transition-all duration-300 hover:shadow-lg hover:border-[#A95332]/40"
    >
      {/* Desktop layout: image left, content right */}
      <div className="grid grid-cols-1 md:grid-cols-2">
        {/* Image */}
        <div className="overflow-hidden bg-[#FAF6F0]">
          <img
            src={image}
            alt={title}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        </div>
        {/* Content */}
        <div className="flex flex-col p-6 md:p-8 justify-between">
          <div>
            <p className="text-xs uppercase tracking-wider font-semibold text-[#A95332] mb-2">
              {date || "Latest Article"} · {readingTime || "5 min"}
            </p>
            <h2
              style={{ fontFamily: '"Playfair Display", Georgia, serif' }}
              className="text-2xl md:text-3xl font-bold text-[#292824] group-hover:text-[#A95332] transition-colors mb-4 line-clamp-2"
            >
              {title}
            </h2>
            <p className="text-[#5E5B53] text-sm md:text-base leading-relaxed line-clamp-3">
              {description}
            </p>
          </div>
          <div className="mt-6 flex items-center justify-between text-xs sm:text-sm text-[#5E5B53] border-t border-[#E4D6C2]/60 pt-4">
            <div className="flex gap-4">
              <span>{views} views</span>
              <span>{comments} comments</span>
            </div>
            <Link
              to={`/blog/${slug}`}
              className="font-semibold text-[#A95332] hover:text-[#8C4024] transition-colors flex items-center gap-1"
            >
              Read More &rarr;
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
};

export default BlogCard;
