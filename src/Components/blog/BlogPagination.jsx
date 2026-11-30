import React from 'react';
import { Link } from 'react-router-dom';

const BlogPagination = ({ current, total, onChange }) => {
  if (total <= 1) return null;
  const pages = [];
  for (let i = 1; i <= total; i++) {
    pages.push(i);
  }
  return (
    <div className="flex justify-center items-center gap-2 mt-8">
      {current > 1 && (
        <Link
          to={`?page=${current - 1}`}
          onClick={(e) => { e.preventDefault(); onChange(current - 1); }}
          className="px-4 py-2 border border-[#E4D6C2] rounded-xl text-sm font-medium text-[#292824] bg-white hover:bg-[#FAF6F0] transition-colors"
        >
          Prev
        </Link>
      )}
      {pages.map((p) => (
        <button
          key={p}
          onClick={() => onChange(p)}
          className={`px-4 py-2 border rounded-xl text-sm font-medium transition-all ${
            p === current
              ? 'bg-[#A95332] text-white border-[#A95332] shadow-sm'
              : 'border-[#E4D6C2] bg-white text-[#292824] hover:bg-[#FAF6F0]'
          }`}
        >
          {p}
        </button>
      ))}
      {current < total && (
        <Link
          to={`?page=${current + 1}`}
          onClick={(e) => { e.preventDefault(); onChange(current + 1); }}
          className="px-4 py-2 border border-[#E4D6C2] rounded-xl text-sm font-medium text-[#292824] bg-white hover:bg-[#FAF6F0] transition-colors"
        >
          Next
        </Link>
      )}
    </div>
  );
};

export default BlogPagination;
