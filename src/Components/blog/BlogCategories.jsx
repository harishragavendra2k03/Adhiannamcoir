import React from 'react';

const BlogCategories = ({ categories, active, onSelect }) => {
  return (
    <div className="flex flex-wrap gap-2">
      {categories.map((cat) => (
        <button
          key={cat}
          onClick={() => onSelect(cat)}
          className={`px-4 py-2 rounded-full border text-xs sm:text-sm font-medium transition-all ${
            active === cat
              ? 'bg-[#A95332] text-white border-[#A95332] shadow-sm'
              : 'bg-white text-[#292824] border-[#E4D6C2] hover:bg-[#FAF6F0] hover:border-[#D3B58B]'
          }`}
        >
          {cat}
        </button>
      ))}
    </div>
  );
};

export default BlogCategories;
