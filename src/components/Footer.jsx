import React from 'react';
import { Camera, MapPin, Mail, Phone } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="max-w-7xl mx-auto px-6 pb-12 pt-8">
      <div className="bg-white border border-[#A5D6A7] rounded-3xl p-8 md:p-12 shadow-sm text-[#1B5E20]">
        
        <div className="grid md:grid-cols-12 gap-8 pb-10 border-b border-[#A5D6A7]/50">
          
          {/* Brand Info */}
          <div className="md:col-span-5 space-y-3">
            <div className="flex items-center gap-2.5">
              {/* <div className="bg-[#1B5E20] p-2 rounded-xl text-white">
                <Camera className="w-5 h-5" />
              </div> */}
              <span className="text-xl font-extrabold tracking-wider">FOTO CANTIK</span>
            </div>
            <p className="text-xs text-[#1B5E20]/70 font-medium leading-relaxed max-w-sm">
              Studio • Print • Frame • Corporate. <br />
              Mengabadikan keindahan momen terbaik Anda dengan sentuhan estetik & alami.
            </p>
          </div>

          {/* Kontak (Sudah diubah ke Kendari) */}
          <div className="md:col-span-4 space-y-3">
            <h4 className="text-sm font-bold tracking-wide">Kontak</h4>
            <ul className="space-y-2 text-xs font-medium text-[#1B5E20]/80">
              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-[#66BB6A] shrink-0 mt-0.5" />
                <span>Kendari, Sulawesi Tenggara</span>
              </li>
              {/* <li className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-[#66BB6A] shrink-0" />
                <span>halo@fotocantik.com</span>
              </li> */}
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-[#66BB6A] shrink-0" />
                <span>+62 812-1193-5393</span>
              </li>
            </ul>
          </div>

          {/* Quick Links (Sudah diubah Cabang -> Lokasi) */}
          <div className="md:col-span-3 space-y-3">
            <h4 className="text-sm font-bold tracking-wide">Quick Links</h4>
            <div className="grid grid-cols-2 gap-2 text-xs font-medium text-[#1B5E20]/80">
              <a href="#about" className="hover:text-[#66BB6A] transition">Beranda</a>
              <a href="#services" className="hover:text-[#66BB6A] transition">Layanan Studio</a>
              <a href="#branches" className="hover:text-[#66BB6A] transition">Lokasi</a>
              <a href="#portfolio" className="hover:text-[#66BB6A] transition">Portofolio</a>
              <a href="#services" className="hover:text-[#66BB6A] transition">Paket</a>
              <a href="https://wa.me/6281234567890" target="_blank" rel="noreferrer" className="hover:text-[#66BB6A] transition">Kontak</a>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-6 flex flex-col md:flex-row justify-between items-center gap-4 text-xs font-medium text-[#1B5E20]/60">
          <p>© 2026 Foto Cantik. All rights reserved.</p>

          <div className="flex gap-2">
            <span className="bg-[#E8F5E9] border border-[#A5D6A7] text-[#1B5E20] px-3.5 py-1 rounded-full text-[11px] font-bold">
              Studio
            </span>
            {/* <span className="bg-[#E8F5E9] border border-[#A5D6A7] text-[#1B5E20] px-3.5 py-1 rounded-full text-[11px] font-bold">
              Photobox
            </span> */}
            <span className="bg-[#E8F5E9] border border-[#A5D6A7] text-[#1B5E20] px-3.5 py-1 rounded-full text-[11px] font-bold">
              Print
            </span>
          </div>
        </div>

      </div>
    </footer>
  );
}