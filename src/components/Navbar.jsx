import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Camera, Menu, X } from 'lucide-react';

export default function Navbar() {
  const [activeSection, setActiveSection] = useState('about');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['about', 'portfolio', 'services', 'branches'];
      const scrollPosition = window.scrollY + 200;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { id: 'about', label: 'Tentang' },
    { id: 'portfolio', label: 'Portofolio' },
    { id: 'services', label: 'Paket' },
    { id: 'branches', label: 'Lokasi' },
  ];

  return (
    <header className="sticky top-0 z-50 bg-[#E8F5E9]/95 backdrop-blur-md border-b border-[#A5D6A7]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex justify-between items-center">
        
        {/* Logo */}
        <a href="#about" className="flex items-center gap-2.5">
          {/* <div className="bg-[#1B5E20] p-2 rounded-xl text-white shadow-sm">
            <Camera className="w-5 h-5" />
          </div> */}
          <div>
            <span className="text-base sm:text-lg font-extrabold tracking-wider text-[#1B5E20] block leading-none">FOTO CANTIK</span>
            <span className="text-[9px] sm:text-[10px] text-[#1B5E20]/70 font-bold">Studio | Photobox | Cetak</span>
          </div>
        </a>

        {/* Menu Desktop */}
        <div className="hidden md:flex items-center gap-2 bg-white/80 p-1.5 rounded-full border border-[#A5D6A7] shadow-inner">
          {navLinks.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.id}
                href={`#${link.id}`}
                className={`relative px-5 py-2 rounded-full text-xs font-bold transition-colors duration-300 ${
                  isActive ? 'text-white' : 'text-[#1B5E20]/80 hover:text-[#1B5E20]'
                }`}
              >
                {isActive && (
                  <motion.div
                    layoutId="activeTab"
                    className="absolute inset-0 bg-[#1B5E20] rounded-full"
                    transition={{ type: 'spring', duration: 0.5 }}
                  />
                )}
                <span className="relative z-10">{link.label}</span>
              </a>
            );
          })}
        </div>

        {/* Tombol CTA Desktop */}
        <div className="hidden md:block">
          <a 
            href="https://wa.me/6281211935393" 
            target="_blank" 
            rel="noreferrer" 
            className="bg-[#1B5E20] text-white font-bold text-xs px-6 py-2.5 rounded-full hover:bg-[#66BB6A] transition-all duration-300 shadow-md"
          >
            Book Sekarang
          </a>
        </div>

        {/* Tombol Hamburger HP */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden bg-white p-2 rounded-xl border border-[#A5D6A7] text-[#1B5E20]"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Dropdown Menu Saat Buka di HP */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-b border-[#A5D6A7] px-4 py-4 space-y-3"
          >
            {navLinks.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={() => setMobileMenuOpen(false)}
                className={`block px-4 py-2.5 rounded-xl text-sm font-bold transition-colors ${
                  activeSection === link.id
                    ? 'bg-[#1B5E20] text-white'
                    : 'text-[#1B5E20] hover:bg-[#E8F5E9]'
                }`}
              >
                {link.label}
              </a>
            ))}
            <a
              href="https://wa.me/6281211935393"
              target="_blank"
              rel="noreferrer"
              onClick={() => setMobileMenuOpen(false)}
              className="block w-full bg-[#1B5E20] text-white text-center font-bold text-xs py-3 rounded-xl shadow-md mt-2"
            >
              Book Sekarang via WhatsApp
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}