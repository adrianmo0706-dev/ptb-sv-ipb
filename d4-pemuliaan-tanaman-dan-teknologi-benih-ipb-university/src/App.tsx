import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import AboutSection from './components/AboutSection';
import VisionMission from './components/VisionMission';
import Statistics from './components/Statistics';
import Advantages from './components/Advantages';
import Infographics from './components/Infographics';
import AcademicTimeline from './components/AcademicTimeline';
import Facilities from './components/Facilities';
import InnovationCareer from './components/InnovationCareer';
import NewsSection from './components/NewsSection';
import AdmissionGallery from './components/AdmissionGallery';
import Chants from './components/Chants';
import Footer from './components/Footer';

export default function App() {
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    // Check local preferences if any
    if (typeof window !== 'undefined') {
      const stored = localStorage.getItem('theme');
      if (stored) return stored === 'dark';
      return window.matchMedia('(prefers-color-scheme: dark)').matches;
    }
    return false;
  });

  useEffect(() => {
    const root = window.document.documentElement;
    if (darkMode) {
      root.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      root.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [darkMode]);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 text-gray-900 dark:text-gray-100 transition-colors duration-300 antialiased font-sans flex flex-col justify-between">
      
      {/* Navigation Header */}
      <Navbar darkMode={darkMode} setDarkMode={setDarkMode} />

      {/* Main Page Sections */}
      <main className="flex-grow">
        
        {/* Banner Cinematic Slider */}
        <Hero />

        {/* Profile Intro & Core Competencies */}
        <AboutSection />

        {/* Strategic Visi & Misi */}
        <VisionMission />

        {/* Count achievements Dashboard stats */}
        <Statistics />

        {/* Institutional Advantages */}
        <Advantages />

        {/* Interactive Infographic workflow simulation */}
        <Infographics />

        {/* Roadmap detailed curriculum */}
        <AcademicTimeline />

        {/* Facilities Filterable Gallery */}
        <Facilities />

        {/* Innovations Varieties & Career Projection */}
        <InnovationCareer />

        {/* News and Updates Seminars */}
        <NewsSection />

        {/* Masonry Activities Gallery, Testimonials Carousel, Tuition Fees, Consult queries */}
        <AdmissionGallery />

        {/* Chants & Song lyrics for students */}
        <Chants />

      </main>

      {/* Footer physical channels and Map location */}
      <Footer />

    </div>
  );
}
