/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Facebook, Youtube, Twitter, Linkedin, Video, ArrowUpCircle } from 'lucide-react';

interface FooterProps {
  onScrollToContact: () => void;
}

export default function Footer({ onScrollToContact }: FooterProps) {
  const currentYear = new Date().getFullYear();

  const footerLinks = [
    { name: 'About', href: '#intro' },
    { name: 'Services', href: '#services' },
    { name: 'Locations', href: '#intro' },
    { name: 'Case Studies', href: '#case-studies' },
    { name: 'Press', href: '#awards' },
    { name: 'Blog', href: '#blog' },
    { name: 'FAQ Virtual Tours', href: '#services' },
    { name: 'Partner With Us', href: '#contact' },
    { name: 'Client Referral Program', href: '#contact' },
    { name: 'Employee Referral Program', href: '#contact' },
    { name: 'Contact', href: '#contact' },
  ];

  const handleArrowScroll = (e: React.MouseEvent) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-neutral-950 border-t border-white/5 pt-16 pb-12 text-white/70 relative z-20">
      
      {/* Decorative Top Accent */}
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-amber-400/30 to-transparent" />

      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pb-12 border-b border-white/5">
          
          {/* About Section - col span 5 */}
          <div className="lg:col-span-5 space-y-5">
            <div className="flex items-center gap-3">
              <svg className="w-6 h-6" viewBox="0 0 100 100" fill="none">
                <circle cx="50" cy="50" r="45" stroke="#3b82f6" strokeWidth="8" />
                <path 
                  d="M 32 64 C 32 50, 40 38, 40 50 C 40 62, 48 50, 52 42 C 54 36, 58 35, 62 48" 
                  stroke="#fbbf24" 
                  strokeWidth="8" 
                  strokeLinecap="round" 
                  fill="none" 
                />
              </svg>
              <h4 className="text-sm font-mono tracking-widest text-white uppercase font-bold">
                About Momentum 360
              </h4>
            </div>

            <p className="text-xs text-white/60 leading-relaxed font-sans mt-3">
              Elevate your online presence with Momentum Virtual Tours. We offer premium-quality Google 360 virtual tours powered by Street View technology — along with professional photography, video production, and a full suite of digital services.
            </p>

            {/* Social Links with standard SVGs */}
            <div className="flex items-center gap-4 pt-3">
              <a 
                href="https://facebook.com" 
                target="_blank" 
                rel="noreferrer"
                className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center text-white/50 hover:text-white hover:bg-white/10 transition"
                title="Facebook"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a 
                href="https://youtube.com" 
                target="_blank" 
                rel="noreferrer"
                className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center text-white/50 hover:text-white hover:bg-white/10 transition"
                title="YouTube"
              >
                <Youtube className="w-4 h-4" />
              </a>
              <a 
                href="https://twitter.com" 
                target="_blank" 
                rel="noreferrer"
                className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center text-white/50 hover:text-white hover:bg-white/10 transition"
                title="Twitter"
              >
                <Twitter className="w-4 h-4" />
              </a>
              <a 
                href="https://linkedin.com" 
                target="_blank" 
                rel="noreferrer"
                className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center text-white/50 hover:text-white hover:bg-white/10 transition"
                title="LinkedIn"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a 
                href="https://vimeo.com" 
                target="_blank" 
                rel="noreferrer"
                className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center text-white/50 hover:text-white hover:bg-white/10 transition"
                title="Vimeo"
              >
                <Video className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Links grid - columns block */}
          <div className="lg:col-span-4 grid grid-cols-2 gap-6">
            <div className="space-y-4">
              <h5 className="text-[10px] font-mono tracking-widest text-white uppercase font-bold">
                Directory Links
              </h5>
              <div className="flex flex-col gap-2">
                {footerLinks.slice(0, 6).map((link) => (
                  <a 
                    key={link.name} 
                    href={link.href}
                    className="text-xs text-white/50 hover:text-white transition-all duration-150 py-0.5 font-sans"
                  >
                    {link.name}
                  </a>
                ))}
              </div>
            </div>

            <div className="space-y-4">
              <h5 className="text-[10px] font-mono tracking-widest text-white uppercase font-bold">
                Programs & Network
              </h5>
              <div className="flex flex-col gap-2">
                {footerLinks.slice(6).map((link) => (
                  <a 
                    key={link.name} 
                    href={link.href}
                    className="text-xs text-white/50 hover:text-white transition-all duration-150 py-0.5 font-sans"
                  >
                    {link.name}
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Dynamic footer CTA with glowing action */}
          <div className="lg:col-span-3 space-y-4">
            <h5 className="text-[10px] font-mono tracking-widest text-white uppercase font-bold">
              Ready to Upgrade?
            </h5>
            <p className="text-xs text-white/50 font-sans leading-relaxed">
              Gain access to spatial 3D cameras and Google Street View SEO tools instantly.
            </p>

            <button
              onClick={onScrollToContact}
              className="w-full py-3.5 rounded-full bg-white/5 hover:bg-white/15 text-white border border-white/15 hover:border-amber-400 font-mono text-xs tracking-widest uppercase text-center transition-all duration-300 hover:scale-105 cursor-pointer"
            >
              Speak With A Content Expert
            </button>
          </div>

        </div>

        {/* Legal disclosures and copyright */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-[10px] font-mono text-white/30">
          <div>
            © {currentYear} Momentum 360. Content Marketing Agency. All Rights Reserved. Philadelphia & Nationwide.
          </div>
          <div className="flex items-center gap-6">
            <a href="#services" className="hover:text-white transition">Privacy Policy</a>
            <span>•</span>
            <a href="#intro" className="hover:text-white transition">Terms of Service</a>
            <span>•</span>
            <button 
              onClick={handleArrowScroll}
              className="text-amber-400 hover:text-white transition flex items-center gap-1.5 font-mono cursor-pointer"
              title="Return to spatial header top"
            >
              TOP OF CANVAS <ArrowUpCircle className="w-4 h-4 text-amber-400 animate-pulse" />
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
}
