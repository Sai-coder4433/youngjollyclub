import React from 'react';

const HeroSection: React.FC = () => {
  return (
    <div 
      id="hero"
      className="min-h-screen flex items-center justify-center bg-cover bg-center bg-no-repeat relative p-4 pt-24"
      style={{ backgroundImage: "url('https://i.postimg.cc/wvm60MVL/Untitled-design-1.png')" }}
    >
      <div className="absolute inset-0 bg-black/40"></div>
      
      <div className="relative text-center text-cream p-6 border-2 border-accentGold rounded-lg shadow-gold-glow bg-black/50 max-w-md mx-auto flex flex-col items-center">
        <h1 className="font-marathi text-4xl font-bold text-accentGold drop-shadow-[0_2px_2px_rgba(0,0,0,0.8)]">
          || बाप्पा मानाचा ||
        </h1>
        <p className="mt-4 font-sans text-xl tracking-wider font-light text-cream">
          यंग जॉली क्लब, सुभाष चौक, बाजारपेठ चाकण
        </p>
        <a
          href="https://docs.google.com/forms/d/e/1FAIpQLSdVoeNZ9mD1LJrwzhV3TVBQt3t2MDGnJkSEwKMZexhgyHNW8w/viewform?usp=dialog"
          target="_blank"
          rel="noopener noreferrer"
          className="mt-8 inline-block px-10 py-3 font-bold text-white bg-gradient-to-r from-accentRed to-accentGold rounded-lg shadow-lg transition-all duration-300 ease-in-out hover:shadow-gold-glow-hover hover:from-accentGold hover:to-accentRed transform hover:scale-105 font-marathi text-xl"
        >
          नोंदणी फॉर्म भरा
        </a>
      </div>
    </div>
  );
};

export default HeroSection;