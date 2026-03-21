import React from 'react';
import Link from "next/link";

const Footer = () => {
  return (
    <footer className="bg-[#2D1E12] text-[#FFF5E4]/80 py-16 px-6 border-t border-[#FF7F3F]/20">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 mb-16">
          {/* Brand Section */}
          <div className="md:col-span-5 lg:col-span-4">
            <h2 className="text-3xl font-bold text-white mb-4 font-philosopher">JawaraJawa</h2>
            <p className="text-[#FFF5E4]/60 leading-relaxed max-w-sm">
              Platform belajar bahasa Jawa modern yang menggabungkan teknologi AI dengan kearifan lokal. Lestarikan budaya dengan cara yang menyenangkan.
            </p>
          </div>

          {/* Navigation Links */}
          <div className="md:col-span-7 lg:col-span-8 flex flex-col md:flex-row gap-12 md:gap-24 md:justify-end">
            {/* Column 1: Fitur */}
            <div>
              <h3 className="text-white font-bold mb-6">Fitur</h3>
              <ul className="space-y-4">
                <li><Link href="/njawi-look" className="hover:text-[#FF7F3F] transition-colors">Njawi Look</Link></li>
                <li><Link href="/aksara-lab" className="hover:text-[#FF7F3F] transition-colors">Aksara Lab</Link></li>
                <li><Link href="/pepak-battle" className="hover:text-[#FF7F3F] transition-colors">Pepak Battle</Link></li>
                <li><Link href="/auto-alus" className="hover:text-[#FF7F3F] transition-colors">Auto Alus</Link></li>
                <li><Link href="/flash-jowo" className="hover:text-[#FF7F3F] transition-colors">Flash Jowo</Link></li>
                <li><Link href="/tembang-macapat" className="hover:text-[#FF7F3F] transition-colors">Tembang Macapat</Link></li>
                <li><Link href="/tanding-jowo" className="hover:text-[#FF7F3F] transition-colors">Tanding Jowo</Link></li>
              </ul>
            </div>

            {/* Column 2: Tentang Aplikasi */}
            <div>
              <h3 className="text-white font-bold mb-6">Tentang Aplikasi</h3>
              <ul className="space-y-4">
                <li><Link href="/about" className="hover:text-[#FF7F3F] transition-colors">Tim Pengembang</Link></li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="pt-8 border-t border-[#FF7F3F]/20 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-[#FFF5E4]/40">
          <p>&copy; {new Date().getFullYear()} JawaraJawa. All rights reserved.</p>
          <div className="flex gap-8">
            <a href="#" className="hover:text-surface/60 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-surface/60 transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
