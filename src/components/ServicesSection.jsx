import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { services } from '../data/studioData';
import { Check, X, MessageCircle, Sparkles } from 'lucide-react';

export default function ServicesSection() {
  const [selectedPackage, setSelectedPackage] = useState(null);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, x: 80 },
    visible: { 
      opacity: 1, 
      x: 0, 
      transition: { duration: 0.6, ease: [0.25, 0.1, 0.25, 1] } 
    },
  };

  return (
    <section id="services" className="max-w-7xl mx-auto px-6 pt-24 pb-20 overflow-hidden relative">
      {/* Header */}
      <motion.div 
        initial={{ opacity: 0, x: -50 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
        className="mb-12"
      >
        <span className="bg-[#A5D6A7]/40 text-[#1B5E20] text-xs font-bold px-4 py-1.5 rounded-full uppercase tracking-wider">
          Pilihan Terbaik
        </span>
        <h2 className="text-3xl md:text-5xl font-extrabold text-[#1B5E20] mt-3">Paket Foto Studio</h2>
        <p className="text-[#1B5E20]/70 text-sm md:text-base mt-2 font-medium">
          Klik salah satu paket untuk melihat detail lengkap dan reservasi.
        </p>
      </motion.div>

      {/* Grid Kartu Paket */}
      <motion.div 
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-50px" }}
        className="grid md:grid-cols-2 lg:grid-cols-4 gap-6"
      >
        {services.map((item) => (
          <motion.div
            key={item.id}
            variants={cardVariants}
            whileHover={{ y: -10, transition: { duration: 0.2 } }}
            className="bg-white border border-[#A5D6A7] hover:border-[#1B5E20] p-6 rounded-3xl flex flex-col justify-between shadow-sm hover:shadow-xl transition-shadow duration-300 relative group cursor-pointer"
            onClick={() => setSelectedPackage(item)}
          >
            {item.id === 2 && (
              <span className="absolute -top-3.5 right-6 bg-[#66BB6A] text-white text-xs font-extrabold px-3 py-1 rounded-full shadow-md">
                Best Seller
              </span>
            )}

            <div>
              <p className="text-[10px] font-bold text-[#1B5E20]/60 uppercase tracking-wider">PAKET STUDIO</p>
              <h3 className="text-xl font-bold text-[#1B5E20] mt-1">{item.title}</h3>
              <p className="text-[#1B5E20]/70 text-xs mt-2 font-medium leading-relaxed line-clamp-2">{item.desc}</p>

              <div className="my-5">
                <span className="text-[10px] text-[#1B5E20]/60 font-semibold">Mulai dari</span>
                <p className="text-2xl font-extrabold text-[#66BB6A] mt-0.5">{item.price}</p>
              </div>
            </div>

            <button
              onClick={() => setSelectedPackage(item)}
              className="mt-4 w-full bg-[#1B5E20] text-white hover:bg-[#66BB6A] font-bold text-xs text-center py-2.5 rounded-2xl transition-colors duration-300 shadow-md block"
            >
              Lihat Detail Paket
            </button>
          </motion.div>
        ))}
      </motion.div>

      {/* MODAL POPUP */}
      <AnimatePresence>
        {selectedPackage && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
            {/* Backdrop Gelap Transparan */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedPackage(null)}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            />

            {/* Modal Box Bento Style */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              className="relative bg-white border border-[#A5D6A7] rounded-3xl p-6 md:p-8 max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-2xl z-10 text-[#1B5E20]"
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedPackage(null)}
                className="absolute top-5 right-5 bg-[#E8F5E9] hover:bg-[#A5D6A7]/50 p-2 rounded-full transition text-[#1B5E20]"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="grid md:grid-cols-12 gap-6 items-center">
                {/* Image Preview */}
                <div className="md:col-span-5 relative overflow-hidden rounded-2xl aspect-[4/5] bg-[#E8F5E9]">
                  <img
                    src={selectedPackage.image}
                    alt={selectedPackage.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-md px-3 py-1 rounded-full border border-[#A5D6A7]">
                    <span className="text-[10px] font-bold text-[#1B5E20]">Foto Cantik Studio</span>
                  </div>
                </div>

                {/* Detail Information */}
                <div className="md:col-span-7 space-y-4">
                  <div>
                    <span className="bg-[#E8F5E9] text-[#1B5E20] border border-[#A5D6A7] text-[10px] font-bold px-3 py-1 rounded-full uppercase">
                      Detail Paket
                    </span>
                    <h3 className="text-2xl font-extrabold text-[#1B5E20] mt-2">{selectedPackage.title}</h3>
                    <p className="text-2xl font-black text-[#66BB6A] mt-1">{selectedPackage.price}</p>
                  </div>

                  <p className="text-xs text-[#1B5E20]/80 font-medium leading-relaxed">
                    {selectedPackage.desc}
                  </p>

                  {/* Feature List */}
                  <div className="space-y-2 border-t border-[#A5D6A7]/50 pt-3">
                    <p className="text-xs font-bold text-[#1B5E20]">Fasilitas Termasuk:</p>
                    <ul className="space-y-1.5 text-xs text-[#1B5E20]/80 font-medium">
                      {selectedPackage.features.map((feat, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <Check className="w-4 h-4 text-[#66BB6A] shrink-0 mt-0.5 stroke-[3]" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {selectedPackage.tags.map((tag, i) => (
                      <span key={i} className="bg-[#E8F5E9] text-[#1B5E20] text-[10px] font-bold px-2.5 py-0.5 rounded-md">
                        #{tag}
                      </span>
                    ))}
                  </div>

                  {/* WhatsApp Action Button */}
                  <a
                    href={`https://wa.me/6281234567890?text=Halo%20Foto%20Cantik,%20saya%20ingin%20tanya/booking%20paket%20*${encodeURIComponent(selectedPackage.title)}*`}
                    target="_blank"
                    rel="noreferrer"
                    className="w-full bg-[#1B5E20] hover:bg-[#66BB6A] text-white font-bold text-xs py-3 rounded-2xl transition flex items-center justify-center gap-2 shadow-md mt-4"
                  >
                    <MessageCircle className="w-4 h-4" />
                    Tanya / Booking Paket Ini via WhatsApp
                  </a>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}