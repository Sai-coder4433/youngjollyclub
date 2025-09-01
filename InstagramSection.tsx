import React from 'react';
import SectionWrapper from './SectionWrapper';

const InstagramSection: React.FC = () => {
  return (
    <SectionWrapper className="bg-cream">
      <div className="flex flex-col items-center justify-center gap-6 text-center">
        <div className="max-w-md">
          <h2 className="font-marathi text-3xl font-bold text-accentGold">
            Instagram वर आम्हाला फॉलो करा
          </h2>
          
          <img 
            src="https://i.postimg.cc/WpWb7RT2/young-jolly-club-qr.png" 
            alt="Instagram QR Code" 
            className="w-48 h-48 mx-auto mt-6 rounded-lg shadow-md border-2 border-accentGold/50"
          />
          
          <p className="mt-4 text-lg text-gray-700">
            "मंडळाच्या विविध उपक्रमांची माहिती जाणून घेण्यासाठी – पेज फॉलो करा"
          </p>
          <a
            href="https://www.instagram.com/young_jolly_club"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-block px-8 py-3 bg-gradient-to-r from-accentRed to-accentGold text-white font-bold rounded-lg text-lg shadow-md hover:shadow-gold-glow-hover transition-all duration-300 ease-in-out transform hover:-translate-y-1"
          >
            Follow @young_jolly_club
          </a>
        </div>
      </div>
    </SectionWrapper>
  );
};

export default InstagramSection;