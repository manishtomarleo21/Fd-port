import React from 'react';
import { Routes, Route } from 'react-router-dom';
import CoverSection from './components/CoverSection';
import LatestWorks from './components/LatestWorks';
import SkillSection from './components/SkillSection';
import ExperienceSection from './components/ExperienceSection';
import StatementSection from './components/StatementSection';
import ThankYouSection from './components/ThankYouSection';
import AboutMeSection from './components/AboutMeSection';
import WorksSection from './components/WorksSection';

export default function App() {
  return (
    <div className="relative bg-[#1E1F1C] text-white font-sans min-h-screen">
      {/* Fixed Background Image and Overlay */}
      <div className="fixed inset-0 z-0 w-full h-full">
        <img
          src="/images/hero.jpg"
          alt="Hero Background"
          className="w-full h-full object-cover opacity-70"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black via-transparent to-black" />
      </div>
      {/* Main Content (above background) */}
      <div className="relative z-10">
        <Routes>
          <Route path="/" element={
            <>
              <CoverSection />
              <LatestWorks />
              <SkillSection />
              <ExperienceSection />
              <AboutMeSection />
              <StatementSection />
              <ThankYouSection />
            </>
          } />
          <Route path="/works" element={<WorksSection />} />
        </Routes>
      </div>
    </div>
  );
}