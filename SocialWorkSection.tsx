import React from 'react';
import { socialInitiatives } from '../constants';
import type { SocialInitiative, Page } from '../types';
import SectionWrapper from './SectionWrapper';

interface SocialWorkSectionProps {
  navigateTo: (page: Page, hash?: string) => void;
}

const SocialInitiativeCard: React.FC<{ initiative: SocialInitiative, onClick: () => void }> = ({ initiative, onClick }) => {
  return (
    <button onClick={onClick} className="bg-white rounded-xl shadow-lg p-6 text-center transition-all duration-300 ease-in-out hover:shadow-gold-glow hover:scale-105 transform border-2 border-accentGold/50 w-full h-full flex flex-col cursor-pointer">
        <div className="mx-auto flex items-center justify-center h-20 w-20 rounded-full bg-cream mb-6 text-accentRed flex-shrink-0">
          {initiative.icon}
        </div>
        <h3 className="font-marathi text-2xl font-bold text-gray-800 mb-2">{initiative.title}</h3>
        <p className="text-gray-600 flex-grow">{initiative.description}</p>
    </button>
  );
};

const SocialWorkSection: React.FC<SocialWorkSectionProps> = ({ navigateTo }) => {
  const handleCardClick = (title: string) => {
    switch (title) {
      case 'शैक्षणिक मदत':
        navigateTo('educationalHelp');
        break;
      case 'रक्तदान शिबिर':
        navigateTo('bloodDonation');
        break;
      case 'वृक्षारोपण':
        navigateTo('treePlantation');
        break;
      case 'सांस्कृतिक कार्यक्रम':
        navigateTo('culturalProgram');
        break;
      default:
        // do nothing
        break;
    }
  };

  return (
    <SectionWrapper id="upakram" className="bg-cream">
      <div className="text-center mb-12">
        <h2 className="font-marathi text-4xl font-bold text-accentGold">
          मंडळाचे सामाजिक उपक्रम
        </h2>
        <p className="mt-4 max-w-2xl mx-auto text-gray-600 text-lg">
          उत्सवाबरोबरच, आम्ही समाजसेवेसाठी देखील कटिबद्ध आहोत.
        </p>
      </div>
      <div className="grid grid-cols-1 gap-8">
        {socialInitiatives.map((item, index) => (
          <SocialInitiativeCard
            key={index}
            initiative={item}
            onClick={() => handleCardClick(item.title)}
          />
        ))}
      </div>
    </SectionWrapper>
  );
};

export default SocialWorkSection;
