import React from 'react';
import { motion } from 'framer-motion';
import { gallery } from '../data/studioData';

export default function PortfolioSection() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } }
  };

  return (
    <section id="portfolio" className="max-w-7xl mx-auto px-6 py-20">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ duration: 0.5 }}
        className="mb-12 text-center"
      >
        <span className="bg-[#A5D6A7]/40 text-[#1B5E20] text-xs font-bold px-4 py-1.5 rounded-full uppercase tracking-wider">
          Portofolio Estetik
        </span>
        <h2 className="text-3xl md:text-5xl font-extrabold text-[#1B5E20] mt-3">Hasil Karya Terbaru</h2>
      </motion.div>

      <motion.div 
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-50px' }}
        className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6"
      >
        {gallery.map((item) => (
          <motion.div
            key={item.id}
            variants={itemVariants}
            whileHover={{ y: -8 }}
            className="group relative overflow-hidden rounded-3xl bg-white border border-[#A5D6A7] shadow-sm hover:shadow-xl transition-all duration-500 cursor-pointer aspect-[4/5]"
          >
            <img 
              src={item.img} 
              alt={item.title} 
              className="w-full h-full object-cover group-hover:scale-110 transition duration-700 ease-out" 
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#1B5E20]/90 via-[#1B5E20]/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6 text-white">
              <span className="text-xs text-[#A5D6A7] font-semibold uppercase tracking-wider">{item.category}</span>
              <h3 className="text-xl font-bold">{item.title}</h3>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}