import React, { useEffect } from 'react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import WhyUsSection from './components/WhyUsSection';
import PortfolioSection from './components/PortfolioSection'; // 1. Portofolio Pertama
import ServicesSection from './components/ServicesSection';   // 2. Paket Kedua
import BranchesSection from './components/BranchesSection';   // 3. Lokasi Ketiga
import Footer from './components/Footer';

export default function App() {
  useEffect(() => {
    if ('scrollRestoration' in history) {
      history.scrollRestoration = 'manual';
    }
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-[#E8F5E9] font-sans antialiased">
      <Navbar />
      <main>
        <HeroSection />
        <WhyUsSection />
        <PortfolioSection />
        <ServicesSection />
        <BranchesSection />
      </main>
      <Footer />
    </div>
  );
}