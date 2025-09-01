import React, { useEffect } from 'react';
import SectionWrapper from './SectionWrapper';

// Add instgrm to the window object for TypeScript to recognize it
declare global {
  interface Window {
    instgrm?: {
      Embeds: {
        process: () => void;
      };
    };
  }
}

const BloodDonationPage: React.FC = () => {
    useEffect(() => {
        // The Instagram embed script is loaded in index.html.
        // This function call finds and processes any instagram embeds on the current page.
        if (window.instgrm) {
            window.instgrm.Embeds.process();
        }
    }, []);

  return (
    <div className="bg-cream pt-24"> {/* Add padding top to account for the fixed header */}
      
      {/* Hero Section */}
      <SectionWrapper className="bg-cream !pt-8 text-center">
        <h1 className="font-marathi text-4xl font-bold text-accentGold">
          रक्तदान शिबिर २०२५
        </h1>
        <p className="mt-4 font-sans text-xl text-gray-700">
          यंग जॉली क्लब आयोजित सामाजिक उपक्रम
        </p>
      </SectionWrapper>
      
      {/* Image Showcase */}
      <SectionWrapper className="bg-cream">
        <div className="grid grid-cols-1 gap-8 items-center">
          <div className="rounded-lg overflow-hidden shadow-lg transition-transform duration-300 hover:scale-105">
            <img 
              src="https://abhi2227.github.io/young-jolly-club-chakan/img/blood-donestion.png" 
              alt="रक्तदान शिबिर" 
              className="w-full h-full object-cover"
            />
          </div>
          <div className="rounded-lg overflow-hidden shadow-lg transition-transform duration-300 hover:scale-105 flex justify-center bg-white">
            <blockquote 
                className="instagram-media" 
                data-instgrm-permalink="https://www.instagram.com/young_jolly_club/p/DOBtuegkhgB/" 
                data-instgrm-version="14"
                style={{ maxWidth: '540px', width: 'calc(100% - 2px)', margin: '1px' }}
            >
            </blockquote>
          </div>
        </div>
      </SectionWrapper>

      {/* Description and CTA */}
      <SectionWrapper className="bg-cream">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="font-marathi text-3xl font-bold text-accentGold mb-6">उपक्रमाबद्दल</h2>
          <div className="space-y-6 text-lg text-gray-800 leading-relaxed mb-10 text-left">
            <p>
              "आमच्या मंडळाने दरवर्षीप्रमाणे या वर्षीदेखील रक्तदान शिबिर आयोजित केले. या शिबिरामध्ये शेकडो नागरिकांनी उत्साहाने सहभाग नोंदवला आणि अनेकांचे जीव वाचविण्यास हातभार लावला."
            </p>
            <p>
            "ठरावीक काळात रुग्णांना आवश्यक असणाऱ्या रक्ताची कमता निर्माण होते व त्या काळात शाळा, कॉलेज बंद असल्याने रक्तदान शिबिरे आयोजित करण्यास मर्यादा येतात. या गोष्टींची माहिती समजल्यानंतर यंग जॉली क्लब ने नेमक्या याच काळात रक्तदान शिबिरे आयोजित करून रक्त संकलनात नेहमीच अधिकचे संकलन करून चाकणमध्ये सर्वात जास्त रक्त संकलनाचा मान मिळवून समाजाप्रती असणाऱ्या कर्तव्याचे निश्चितपणे नियमित पालन केलेले आहे, करीत आहे आणि भविष्यातहि करणार आहे."
            </p>
          </div>
          <a
            href="https://docs.google.com/forms/d/e/1FAIpQLSfieqltbCsOe5qEvytBSLBqMmKJRMZqJg2EEnbungYOWCdcVg/viewform?usp=dialog"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block px-10 py-4 font-bold text-white bg-gradient-to-r from-accentRed to-accentGold rounded-lg shadow-lg transition-all duration-300 ease-in-out hover:shadow-gold-glow-hover hover:from-accentGold hover:to-accentRed transform hover:scale-110 font-marathi text-xl"
          >
            रक्तदानासाठी नोंदणी करा
          </a>
        </div>
      </SectionWrapper>
    </div>
  );
};

export default BloodDonationPage;