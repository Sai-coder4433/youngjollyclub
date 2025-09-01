import React, { useState } from 'react';
import type { Page } from '../types';

interface HeaderProps {
  navigateTo: (page: Page, hash?: string) => void;
  currentPage: Page;
}

const Header: React.FC<HeaderProps> = ({ navigateTo, currentPage }) => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isDropdownOpen, setIsDropdownOpen] = useState(false);

    const handleNavigation = (page: Page, hash?: string) => {
        // If navigating to a section on a different page, first navigate to home
        if (hash && currentPage !== 'home') {
            navigateTo('home', hash);
        } else {
            navigateTo(page, hash);
        }
        setIsMenuOpen(false);
        setIsDropdownOpen(false);
    };

    return (
        <header
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 bg-accentGold shadow-lg border-b-2 border-yellow-200/60`}
        >
            <div className="max-w-7xl mx-auto px-4 py-3 grid grid-cols-3 items-center">
                {/* Left: Logo */}
                <div className="flex justify-start">
                    <button onClick={() => handleNavigation('home', '#hero')} className="flex-shrink-0">
                        <img src="https://i.postimg.cc/44Lw8pvt/Pawati-2024.png" alt="Young Jolly Club Logo" className="h-14 w-auto" />
                    </button>
                </div>
                
                {/* Center: Title */}
                <div className="text-center">
                    <h1 className="font-marathi text-2xl font-bold text-white drop-shadow-[0_2px_2px_rgba(0,0,0,0.5)]">
                        यंग जॉली क्लब
                    </h1>
                    <p className="font-marathi text-sm italic text-white" style={{ textShadow: '0px 1px 2px #DAA520' }}>
                        बाप्पा मानाचा
                    </p>
                </div>

                {/* Right: Menu Button */}
                <div className="flex justify-end">
                    <button
                        onClick={() => setIsMenuOpen(!isMenuOpen)}
                        className="text-white focus:outline-none"
                        aria-label="Toggle menu"
                    >
                        <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            {isMenuOpen ? (
                                <path strokeLinecap="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                            ) : (
                                <path strokeLinecap="round" strokeWidth={2} d="M4 6h16M4 12h16m-7 6h7" />
                            )}
                        </svg>
                    </button>
                </div>
            </div>

            {/* Mobile Menu */}
            {isMenuOpen && (
                <nav className="bg-accentGold pb-4 border-t border-yellow-200/60">
                    <ul className="flex flex-col items-center gap-6 pt-4">
                        <li><button onClick={() => handleNavigation('home', '#hero')} className="font-marathi text-xl text-white pb-1 border-b-2 border-transparent hover:border-accentRed transition-all duration-300">मुख्यपृष्ठ</button></li>
                        <li className="text-center">
                            <button onClick={() => setIsDropdownOpen(!isDropdownOpen)} className="font-marathi text-xl text-white pb-1 border-b-2 border-transparent hover:border-accentRed transition-all duration-300 flex items-center gap-2">
                                उपक्रम
                                <svg className={`h-5 w-5 transition-transform ${isDropdownOpen ? 'rotate-180' : ''}`} fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" /></svg>
                            </button>
                            {isDropdownOpen && (
                                <div className="bg-yellow-100/30 rounded-md mt-2 py-2">
                                    <button onClick={() => handleNavigation('home', '#upakram')} className="block w-full px-4 py-2 font-marathi text-lg text-white hover:bg-yellow-200/50">सामाजिक उपक्रम</button>
                                    <button onClick={() => handleNavigation('bloodDonation')} className="block w-full px-4 py-2 font-marathi text-lg text-white hover:bg-yellow-200/50">रक्तदान शिबिर</button>
                                    <button onClick={() => handleNavigation('educationalHelp')} className="block w-full px-4 py-2 font-marathi text-lg text-white hover:bg-yellow-200/50">शैक्षणिक मदत</button>
                                    <button onClick={() => handleNavigation('treePlantation')} className="block w-full px-4 py-2 font-marathi text-lg text-white hover:bg-yellow-200/50">वृक्षारोपण</button>
                                    <button onClick={() => handleNavigation('culturalProgram')} className="block w-full px-4 py-2 font-marathi text-lg text-white hover:bg-yellow-200/50">सांस्कृतिक कार्यक्रम</button>
                                </div>
                            )}
                        </li>
                        <li><button onClick={() => handleNavigation('home', '#yogdan')} className="font-marathi text-xl text-white pb-1 border-b-2 border-transparent hover:border-accentRed transition-all duration-300">योगदान</button></li>
                        <li><button onClick={() => handleNavigation('home', '#sampark')} className="font-marathi text-xl text-white pb-1 border-b-2 border-transparent hover:border-accentRed transition-all duration-300">संपर्क</button></li>
                    </ul>
                </nav>
            )}
        </header>
    );
};

export default Header;
