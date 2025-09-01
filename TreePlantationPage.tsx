import React from 'react';
import SectionWrapper from './SectionWrapper';
import { socialInitiatives } from '../constants';

const TreePlantationPage: React.FC = () => {
  const initiative = socialInitiatives.find(i => i.title === 'वृक्षारोपण');

  if (!initiative) {
    return null; // Or a fallback UI
  }

  return (
    <div className="bg-cream pt-24">
      <SectionWrapper className="bg-cream !pt-8 text-center">
        <h1 className="font-marathi text-4xl font-bold text-accentGold">
          {initiative.title}
        </h1>
        <p className="mt-4 font-sans text-xl text-gray-700">
          यंग जॉली क्लब आयोजित सामाजिक उपक्रम
        </p>
      </SectionWrapper>
      
      {/* This section can be enabled if images are added to constants.tsx */}
      {/* {initiative.images && (
        <SectionWrapper className="bg-cream">
          <div className="grid grid-cols-1 gap-8">
            {initiative.images.map((src, idx) => (
              <div key={idx} className="rounded-lg overflow-hidden shadow-lg transition-transform duration-300 hover:scale-105">
                <img 
                  src={src} 
                  alt={`${initiative.title} image ${idx + 1}`} 
                  className="w-full h-full object-cover"
                />
              </div>
            ))}
          </div>
        </SectionWrapper>
      )} */}

      <SectionWrapper className="bg-cream">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="font-marathi text-3xl font-bold text-accentGold mb-6">उपक्रमाबद्दल</h2>
          <div className="space-y-6 text-lg text-gray-800 leading-relaxed mb-10 text-left">
            <p>
              {initiative.description}
            </p>
            <p className="mt-4 text-gray-500">
              (या उपक्रमाची छायाचित्रे लवकरच उपलब्ध होतील.)
            </p>
          </div>
        </div>
      </SectionWrapper>
    </div>
  );
};

export default TreePlantationPage;
