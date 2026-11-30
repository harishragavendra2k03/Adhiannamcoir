import React from 'react';
import { useNavigate } from 'react-router-dom';
import heroImg from '../../assets/hero.png';

const BlogHero = () => {
  const navigate = useNavigate();
  return (
    <section
      className="relative bg-cover bg-center bg-no-repeat py-24 md:py-36 bg-[#292824]"
      style={{ backgroundImage: `url(${heroImg})` }}
    >
      <div className="absolute inset-0 bg-[#292824]/85" />
      <div className="container mx-auto relative z-10 text-center text-white px-4">
        <h1
          style={{ fontFamily: '"Playfair Display", Georgia, serif' }}
          className="text-4xl md:text-5xl font-bold mb-4"
        >
          Insights for a Sustainable Tomorrow
        </h1>
        <p className="text-base md:text-lg mb-8 max-w-2xl mx-auto text-[#F5EFE5]/85">
          Explore ideas, innovations and expert insights on sustainable coconut coir solutions.
        </p>
        <button
          className="bg-[#A95332] hover:bg-[#8C4024] text-white font-semibold py-3 px-7 rounded-xl transition-all shadow-md"
          onClick={() => navigate('/')}
        >
          Back to Home
        </button>
      </div>
    </section>
  );
};

export default BlogHero;
