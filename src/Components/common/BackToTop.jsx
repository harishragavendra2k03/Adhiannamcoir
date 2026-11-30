import React, { useState, useEffect } from 'react';
import { ArrowUp } from 'lucide-react';

/**
 * Sticky "Back to top" button.
 * - Appears after the user scrolls down 300px.
 * - Fixed to the bottom‑right corner.
 * - Uses Burnt Terracotta (#A95332) & Warm Ivory (#F5EFE5) theme.
 * - Smooth scrolls to the top when clicked.
 */
const BackToTop = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      if (window.scrollY > 300) {
        setVisible(true);
      } else {
        setVisible(false);
      }
    };
    window.addEventListener('scroll', toggleVisibility);
    toggleVisibility();
    return () => window.removeEventListener('scroll', toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (!visible) return null;

  return (
    <button
      onClick={scrollToTop}
      aria-label="Back to top"
      className="fixed bottom-24 right-5 sm:right-6 z-40 flex items-center gap-1.5 rounded-full bg-[#A95332] text-[#F5EFE5] hover:bg-[#8C4024] px-4 py-2.5 shadow-lg border border-[#D3B58B]/40 transition-all duration-200 hover:-translate-y-1 hover:shadow-xl text-xs font-semibold"
    >
      <ArrowUp size={15} />
      <span>Top</span>
    </button>
  );
};

export default BackToTop;