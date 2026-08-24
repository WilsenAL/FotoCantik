import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

import fotoHeroImg from '../assets/FotoHero/FotoHero.png';

export default function HeroSection() {
  const tags = ['Foto Wisuda','Foto Haji & Umroh', 'Foto Keluarga', 'Pas Foto', 'Wedding Portrait'];

  return (
    <section id="about" className="max-w-7xl mx-auto px-6 pt-28 pb-16 md:pt-32 md:pb-20">
      <div className="grid lg:grid-cols-12 gap-8 items-stretch">
        
        {/* Left Side */}
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="lg:col-span-7 flex flex-col justify-between space-y-8"
        >
          <div className="space-y-6">
            <h1 className="text-4xl md:text-6xl font-extrabold text-[#1B5E20] tracking-tight leading-tight">
              Abadikan Momen, <br />
              <span className="text-[#66BB6A]">Hidupkan Kenangan.</span> <br />
              Create. Capture. Remember.
            </h1>

            <p className="text-[#1B5E20]/80 text-base md:text-lg max-w-xl font-medium leading-relaxed">
              Studio foto profesional yang cocok untuk wisuda, keluarga, couple/wedding, foto grup, pas foto, personal branding, sampai photobox kekinian.
            </p>

            {/* Pill Tags dengan Animasi Hover Scale & Spring */}
            <div className="flex flex-wrap gap-2 pt-2">
              {tags.map((tag, idx) => (
                <motion.span 
                  key={idx} 
                  whileHover={{ 
                    scale: 1.1, 
                    y: -2,
                    backgroundColor: '#1B5E20',
                    color: '#FFFFFF',
                    borderColor: '#1B5E20'
                  }}
                  transition={{ type: 'spring', stiffness: 400, damping: 17 }}
                  className="bg-white border border-[#A5D6A7] text-[#1B5E20] text-xs px-4 py-1.5 rounded-full font-bold shadow-sm cursor-pointer select-none"
                >
                  {tag}
                </motion.span>
              ))}
            </div>

            {/* Buttons */}
            <div className="flex flex-wrap gap-4 pt-4">
              <a 
                href="#services" 
                className="bg-[#1B5E20] text-white hover:bg-[#66BB6A] font-bold px-7 py-3.5 rounded-full flex items-center gap-2 transition-all duration-300 shadow-md hover:scale-105"
              >
                Lihat Paket Studio <ArrowRight className="w-4 h-4" />
              </a>
              <a 
                href="#portfolio" 
                className="bg-white border-2 border-[#1B5E20] text-[#1B5E20] hover:bg-[#A5D6A7]/30 font-bold px-7 py-3.5 rounded-full transition-all duration-300"
              >
                Lihat Portofolio
              </a>
            </div>
          </div>

          {/* Bottom Mini Bento Cards */}
          <div className="grid grid-cols-3 gap-4 pt-6">
            <div className="bg-white border border-[#A5D6A7] p-4 rounded-2xl shadow-sm hover:shadow-md transition">
              <p className="font-bold text-[#1B5E20] text-sm md:text-base">Lighting Rapi</p>
              <p className="text-xs text-[#1B5E20]/70 font-medium mt-1">Tone konsisten</p>
            </div>
            <div className="bg-white border border-[#A5D6A7] p-4 rounded-2xl shadow-sm hover:shadow-md transition">
              <p className="font-bold text-[#1B5E20] text-sm md:text-base">Tim Profesional</p>
              <p className="text-xs text-[#1B5E20]/70 font-medium mt-1">Terarah & jelas</p>
            </div>
            <div className="bg-white border border-[#A5D6A7] p-4 rounded-2xl shadow-sm hover:shadow-md transition">
              <p className="font-bold text-[#1B5E20] text-sm md:text-base">Nyaman</p>
              <p className="text-xs text-[#1B5E20]/70 font-medium mt-1">Studio bersih & rapi</p>
            </div>
          </div>
        </motion.div>

        {/* Right Side: Showcase Frame */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="lg:col-span-5 bg-white border border-[#A5D6A7] p-4 rounded-3xl flex flex-col justify-between shadow-md"
        >
          <div className="relative overflow-hidden rounded-2xl aspect-[4/5]">
            <img 
              src={fotoHeroImg} 
              alt="Foto Cantik Studio" 
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur-md px-4 py-2 rounded-xl border border-[#A5D6A7] shadow-lg">
              <p className="text-xs font-bold text-[#1B5E20]">Foto Cantik Studio</p>
              <p className="text-[10px] text-[#66BB6A] font-bold">We Serve You Better</p>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-2 mt-4 text-center">
            <div className="bg-[#E8F5E9] p-2.5 rounded-xl border border-[#A5D6A7]/50">
              <p className="text-[10px] text-[#1B5E20]/70 uppercase font-bold">Retouch</p>
              <p className="text-xs font-bold text-[#1B5E20]">Natural</p>
            </div>
            <div className="bg-[#E8F5E9] p-2.5 rounded-xl border border-[#A5D6A7]/50">
              <p className="text-[10px] text-[#1B5E20]/70 uppercase font-bold">Backdrop</p>
              <p className="text-xs font-bold text-[#1B5E20]">Aesthetic</p>
            </div>
            <div className="bg-[#E8F5E9] p-2.5 rounded-xl border border-[#A5D6A7]/50">
              <p className="text-[10px] text-[#1B5E20]/70 uppercase font-bold">Output</p>
              <p className="text-xs font-bold text-[#1B5E20]">Digital/Print</p>
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}