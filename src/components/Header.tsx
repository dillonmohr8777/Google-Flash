/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowRight, ShieldCheck, HelpCircle } from 'lucide-react';

interface HeaderProps {
  onScrollToContact: () => void;
}

export default function Header({ onScrollToContact }: HeaderProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const menuItems = [
    { name: 'Services', href: '#services' },
    { name: 'Locations', href: '#intro' },
    { name: 'Case Studies', href: '#case-studies' },
    { name: 'Blog', href: '#blog' },
    { name: 'Awards', href: '#awards' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      scrolled 
        ? 'py-3 bg-neutral-950/70 backdrop-blur-md border-b border-white/5 shadow-2xl' 
        : 'py-5 bg-transparent'
    }`}>
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        
        {/* Logo layout (rebuilt beautifully as dual-color SVG + Text) */}
        <a href="#" className="flex items-center gap-3 group">
          <div className="relative w-9 h-9 flex items-center justify-center">
            {/* Logo background circle */}
            <div className="absolute inset-0 bg-blue-600/10 rounded-full border border-blue-500/20 group-hover:bg-blue-600/20 transition-all duration-300" />
            <svg className="w-6 h-6 z-10" viewBox="0 0 100 100" fill="none">
              <circle cx="50" cy="50" r="45" stroke="#3b82f6" strokeWidth="6" />
              <path 
                d="M 32 64 C 32 50, 40 38, 40 50 C 40 62, 48 50, 52 42 C 54 36, 58 35, 62 48 C 64 54, 68 64, 72 61" 
                stroke="#fbbf24" 
                strokeWidth="8" 
                strokeLinecap="round" 
                fill="none" 
              />
              <path 
                d="M 30 64 L 32 64 C 32 46, 40 38, 42 46" 
                stroke="#fff" 
                strokeWidth="2" 
                strokeLinecap="round" 
                fill="none" 
              />
            </svg>
          </div>
          <span className="text-lg font-bold tracking-tight text-white font-sans transition-all duration-300 group-hover:text-amber-400">
            Momentum <span className="text-amber-400 group-hover:text-white transition-all duration-300">360</span>
          </span>
        </a>

        {/* Desktop Nav menu - Clean transparent items */}
        <div className="hidden md:flex items-center gap-8">
          {menuItems.map((item) => (
            <a
              key={item.name}
              href={item.href}
              className="text-xs font-mono font-medium tracking-widest uppercase text-white/75 hover:text-white transition-all duration-200 relative py-1 after:absolute after:bottom-0 after:left-0 after:right-0 after:h-[1px] after:bg-amber-400 after:scale-x-0 hover:after:scale-x-100 after:transition-transform after:duration-300"
            >
              {item.name}
            </a>
          ))}
        </div>

        {/* Free estimate primary action */}
        <div className="hidden md:block">
          <button
            onClick={onScrollToContact}
            className="px-5 py-2 rounded-full bg-white text-neutral-900 text-xs font-bold font-mono tracking-widest uppercase transition-all duration-300 hover:bg-amber-400 hover:text-neutral-900 hover:scale-105 cursor-pointer shadow-lg hover:shadow-amber-400/20"
          >
            GET FREE ESTIMATE
          </button>
        </div>

        {/* Mobile menu Toggle */}
        <div className="md:hidden">
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="p-2 rounded-lg bg-white/5 border border-white/10 text-white hover:bg-white/10 transition-all cursor-pointer"
          >
            {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

      </div>

      {/* Mobile Menu Backdrop & Drawer */}
      {isOpen && (
        <div className="md:hidden fixed inset-0 top-[60px] bg-neutral-950/95 z-40 flex flex-col p-6 animate-fade-in border-t border-white/5">
          <div className="flex flex-col gap-5 mt-6">
            {menuItems.map((item) => (
              <a
                key={item.name}
                href={item.href}
                onClick={() => setIsOpen(false)}
                className="text-lg font-medium text-white/80 hover:text-white border-b border-white/5 pb-2 py-1"
              >
                {item.name}
              </a>
            ))}
          </div>

          <div className="mt-auto pb-12 flex flex-col gap-4">
            <button
              onClick={() => {
                setIsOpen(false);
                onScrollToContact();
              }}
              className="w-full py-3 rounded-full bg-amber-400 text-neutral-950 text-xs font-bold font-mono tracking-widest uppercase text-center cursor-pointer"
            >
              GET FREE ESTIMATE
            </button>
            <p className="text-center text-[10px] font-mono text-white/30">
              Momentum 360 • Nationwide Coverage
            </p>
          </div>
        </div>
      )}
    </nav>
  );
}
