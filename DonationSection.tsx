import React from 'react';
import SectionWrapper from './SectionWrapper';

const WhatsAppIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 inline-block mr-1" viewBox="0 0 24 24" fill="currentColor">
        <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.894 11.892-1.99-.001-3.956-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.886-.001 2.269.655 4.388 1.874 6.248l-.42 1.545 1.579-.412z"/>
    </svg>
);

const DonationSection: React.FC = () => {
  return (
    <SectionWrapper id="yogdan" className="bg-cream">
      <div className="text-center">
        <h2 className="font-marathi text-4xl font-bold text-accentGold">योगदान दान</h2>
        <p className="mt-4 max-w-2xl mx-auto text-gray-600 text-lg">
          आपल्या लाडक्या बाप्पाच्या उत्सवात आपले योगदान देऊन या सोहळ्याची शोभा वाढवा.
        </p>
      </div>
      <div className="mt-12 flex flex-col items-center justify-center">
        <div className="text-center">
          <h3 className="font-marathi text-2xl font-semibold mb-4 text-gray-800">देणगीसाठी स्कॅन करा</h3>
          <div className="bg-white p-4 rounded-lg shadow-lg border-2 border-accentGold/50">
            <img 
              src="https://i.postimg.cc/YSX5Y7Bg/Screenshot-2025-09-01-205310.png" 
              alt="Payment QR Code" 
              className="w-56 h-auto"
            />
          </div>
          <p className="mt-4 text-gray-700 font-marathi text-base max-w-xs mx-auto">
            "देणगीसाठी स्कॅन करावे व स्क्रीनशॉट खालील नंबर वर पाठवावा"
          </p>
          <p className="mt-2 text-lg text-gray-800">
            <a href="https://wa.me/919850279762" target="_blank" rel="noopener noreferrer" className="inline-flex items-center hover:text-accentGold transition-colors">
              <WhatsAppIcon />
               <span className="font-bold text-accentRed">9850279762</span>
            </a>
          </p>
        </div>
      </div>
    </SectionWrapper>
  );
};

export default DonationSection;
