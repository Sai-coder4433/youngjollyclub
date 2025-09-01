import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import HeroSection from './components/HeroSection';
import InstagramSection from './components/InstagramSection';
import DonationSection from './components/DonationSection';
import SocialWorkSection from './components/SocialWorkSection';
import Footer from './components/Footer';
import BloodDonationPage from './components/BloodDonationPage';
import EducationalHelpPage from './components/EducationalHelpPage';
import TreePlantationPage from './components/TreePlantationPage';
import CulturalProgramPage from './components/CulturalProgramPage';
import type { Page } from './types';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<{ page: Page; hash?: string }>({ page: 'home' });

  const navigateTo = (page: Page, hash?: string) => {
    if (currentPage.page === page && hash) {
      document.querySelector(hash)?.scrollIntoView({ behavior: 'smooth' });
    } else {
      setCurrentPage({ page, hash });
    }
  };

  useEffect(() => {
    if (currentPage.hash) {
      setTimeout(() => {
        const element = document.querySelector(currentPage.hash!);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
    } else {
      window.scrollTo(0, 0);
    }
  }, [currentPage]);

  const renderPage = () => {
    switch (currentPage.page) {
      case 'home':
        return (
          <>
            <HeroSection />
            <InstagramSection />
            <DonationSection />
            <SocialWorkSection navigateTo={navigateTo} />
          </>
        );
      case 'bloodDonation':
        return <BloodDonationPage />;
      case 'educationalHelp':
        return <EducationalHelpPage />;
      case 'treePlantation':
        return <TreePlantationPage />;
      case 'culturalProgram':
        return <CulturalProgramPage />;
      default:
        return (
            <>
              <HeroSection />
              <InstagramSection />
              <DonationSection />
              <SocialWorkSection navigateTo={navigateTo} />
            </>
          );
    }
  };

  return (
    <div className="font-sans text-gray-800 antialiased overflow-x-hidden">
      <Header navigateTo={navigateTo} currentPage={currentPage.page} />
      <main>{renderPage()}</main>
      <Footer />
    </div>
  );
};

export default App;
