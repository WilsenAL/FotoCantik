import React from 'react';
import { motion } from 'framer-motion';
import { studioInfo } from '../data/studioData';
import { MapPin, MessageCircle, ExternalLink } from 'lucide-react';

export default function BranchesSection() {
  return (
    <section id="branches" className="max-w-7xl mx-auto px-6 py-20 overflow-hidden">
      {/* Header */}
      <motion.div 
        initial={{ opacity: 0, x: -50 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="mb-12"
      >
        <span className="bg-[#A5D6A7]/40 text-[#1B5E20] text-xs font-bold px-4 py-1.5 rounded-full uppercase tracking-wider">
          Lokasi Studio
        </span>
        <h2 className="text-3xl md:text-5xl font-extrabold text-[#1B5E20] mt-3">Lokasi Foto Cantik</h2>
        <p className="text-[#1B5E20]/70 text-sm md:text-base mt-2 font-medium">
          Kunjungi studio kami di Kendari untuk pengalaman foto yang nyaman dan estetik.
        </p>
      </motion.div>

      {/* Main Location Showcase Card */}
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="bg-white border border-[#A5D6A7] rounded-3xl p-6 md:p-8 shadow-md"
      >
        <div className="grid md:grid-cols-12 gap-8 items-center">
          
          {/* Left: Foto Toko (diambil dari studioInfo.images) */}
          <div className="md:col-span-6 relative group overflow-hidden rounded-2xl aspect-[4/3] bg-[#E8F5E9]">
            <img 
              src={studioInfo.images[0]} 
              alt={studioInfo.name} 
              className="w-full h-full object-cover transition-all duration-500 hover:scale-105"
            />
          </div>

          {/* Right: Detail Info */}
          <div className="md:col-span-6 space-y-6">
            <div>
              <span className="bg-[#E8F5E9] text-[#1B5E20] border border-[#A5D6A7] text-[10px] font-bold px-3 py-1 rounded-full uppercase">
                Studio Kendari
              </span>
              <h3 className="text-2xl md:text-3xl font-extrabold text-[#1B5E20] mt-3">{studioInfo.name}</h3>
              <p className="text-xs text-[#1B5E20]/80 mt-2 leading-relaxed font-medium">{studioInfo.desc}</p>
            </div>

            <p className="text-xs font-bold text-[#1B5E20] flex items-center gap-2">
              <MapPin className="w-4 h-4 text-[#66BB6A] shrink-0" /> {studioInfo.address}
            </p>

            <div className="flex flex-wrap gap-2">
              {studioInfo.tags.map((tag, i) => (
                <span key={i} className="bg-[#E8F5E9] border border-[#A5D6A7] text-[#1B5E20] text-[11px] font-bold px-3 py-1 rounded-full">
                  {tag}
                </span>
              ))}
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap gap-3 pt-2">
              <motion.a 
                href={studioInfo.mapsUrl} 
                target="_blank" 
                rel="noreferrer"
                whileHover={{ 
                  scale: 1.03, 
                  backgroundColor: '#1B5E20', 
                  color: '#FFFFFF',
                  borderColor: '#1B5E20'
                }}
                whileTap={{ scale: 0.98 }}
                transition={{ type: 'spring', stiffness: 400, damping: 20 }}
                className="bg-[#E8F5E9] border-2 border-[#1B5E20] text-[#1B5E20] text-xs font-bold px-6 py-3.5 rounded-2xl flex items-center gap-2.5 shadow-sm hover:shadow-lg transition-all group"
              >
                <MapPin className="w-4 h-4 text-[#66BB6A] group-hover:text-white transition-colors" /> 
                <span>Petunjuk Jalan (Google Maps)</span>
                <ExternalLink className="w-3.5 h-3.5 opacity-70 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all" />
              </motion.a>

              <motion.a 
                href={`https://wa.me/${studioInfo.phone}`} 
                target="_blank" 
                rel="noreferrer"
                whileHover={{ scale: 1.03, backgroundColor: '#66BB6A' }}
                whileTap={{ scale: 0.98 }}
                transition={{ type: 'spring', stiffness: 400, damping: 20 }}
                className="bg-[#1B5E20] text-white text-xs font-bold px-6 py-3.5 rounded-2xl flex items-center gap-2.5 shadow-md hover:shadow-xl transition-all"
              >
                <MessageCircle className="w-4 h-4" /> 
                <span>Hubungi Admin Kendari</span>
              </motion.a>
            </div>
          </div>

        </div>
      </motion.div>
    </section>
  );
}