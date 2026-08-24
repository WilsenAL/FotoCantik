import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Lightbulb, Image as ImageIcon, ArrowRight } from 'lucide-react';

export default function WhyUsSection() {
  const features = [
    {
      id: 1,
      icon: <Sparkles className="w-5 h-5 text-[#1B5E20]" />,
      title: 'Wisuda, keluarga, wedding',
      desc: 'Dari sesi wisuda yang formal sampai foto keluarga dan portrait wedding yang hangat, semuanya diarahkan supaya hasil tetap elegan.',
    },
    {
      id: 2,
      icon: <Lightbulb className="w-5 h-5 text-[#1B5E20]" />,
      title: 'Pas foto & dokumen resmi',
      desc: 'Cocok untuk pas foto kerja, sekolah, visa, atau kebutuhan administrasi dengan latar merah, biru, dan hasil yang rapi.',
    },
    {
      id: 3,
      icon: <ImageIcon className="w-5 h-5 text-[#1B5E20]" />,
      title: 'Siap digital, print, dan frame',
      desc: 'Setelah sesi selesai, hasilnya bisa lanjut ke digital, cetak foto, sampai frame untuk hadiah atau pajangan rumah.',
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
  };

  return (
    <section className="max-w-7xl mx-auto px-6 py-16">
      {/* Header */}
      <motion.div 
        initial={{ opacity: 0, x: -40 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="max-w-3xl mb-12"
      >
        <h2 className="text-3xl md:text-5xl font-extrabold text-[#1B5E20] tracking-tight">
          Kenapa Foto Studio di Foto Cantik?
        </h2>
        <p className="text-[#1B5E20]/80 text-sm md:text-base font-medium mt-4 leading-relaxed">
          Foto Cantik melayani sesi foto studio yang lebih lengkap dari yang dibayangkan banyak orang: foto wisuda, foto haji & umroh, foto keluarga, couple, personal branding, pas foto untuk visa atau dokumen resmi, sampai portrait wedding dan kebutuhan formal dengan latar merah atau biru.
        </p>
      </motion.div>

      {/* 3 Bento Cards */}
      <motion.div 
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="grid md:grid-cols-3 gap-6"
      >
        {features.map((item) => (
          <motion.div
            key={item.id}
            variants={cardVariants}
            whileHover={{ y: -6, transition: { duration: 0.2 } }}
            className="bg-white border border-[#A5D6A7] p-8 rounded-3xl shadow-sm hover:shadow-md transition-all flex flex-col justify-between"
          >
            <div>
              <div className="bg-[#E8F5E9] border border-[#A5D6A7]/60 w-12 h-12 rounded-2xl flex items-center justify-center mb-6">
                {item.icon}
              </div>
              <h3 className="text-xl font-bold text-[#1B5E20]">{item.title}</h3>
              <p className="text-xs text-[#1B5E20]/75 font-medium mt-3 leading-relaxed">
                {item.desc}
              </p>
            </div>
          </motion.div>
        ))}
      </motion.div>

      
      {/* Button CTA Bottom */}
        <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.3 }}
        className="mt-8"
        >
        <a 
            href="#portfolio" 
            className="inline-flex items-center gap-2 bg-white border border-[#A5D6A7] hover:border-[#1B5E20] hover:bg-[#1B5E20] hover:text-white text-[#1B5E20] text-xs font-bold px-6 py-3 rounded-full shadow-sm hover:shadow-md transition-all duration-300"
        >
            Lihat Portofolio <ArrowRight className="w-4 h-4" />
        </a>
        </motion.div>
    </section>
  );
}