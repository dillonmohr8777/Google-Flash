/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Scan, Globe, Shield, Radio, Activity } from 'lucide-react';

export default function InteractiveGlobe() {
  const [isMorphed, setIsMorphed] = useState(false);
  const [rotation, setRotation] = useState(0);
  const [subsystemStatus, setSubsystemStatus] = useState('ACTIVE');

  // Rotate wireglobe automatically
  useEffect(() => {
    const interval = setInterval(() => {
      setRotation((prev) => (prev + 0.4) % 360);
    }, 16);
    return () => clearInterval(interval);
  }, []);

  const triggerScanAndMorph = () => {
    setIsMorphed(true);
    setSubsystemStatus('RESOLVING LOGO');
    setTimeout(() => {
      setSubsystemStatus('SPATIAL LINK SYNCHRONIZED');
    }, 1500);
  };

  const resetMorph = () => {
    setIsMorphed(false);
    setSubsystemStatus('ACTIVE');
  };

  return (
    <div className="relative flex flex-col items-center justify-center p-6 h-full min-h-[460px] select-none">
      {/* Absolute ambient lights behind */}
      <div className="absolute top-1/4 left-1/4 w-48 h-48 bg-blue-500/10 rounded-full blur-[80px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-48 h-48 bg-amber-500/5 rounded-full blur-[80px] pointer-events-none" />

      {/* Main glass frame container */}
      <div className="w-full max-w-md p-8 rounded-2xl liquid-glass flex flex-col items-center justify-between min-h-[440px] z-10 transition-all duration-500 hover:shadow-[0_20px_50px_rgba(0,0,0,0.3)]">
        
        {/* Telemetry header */}
        <div className="w-full flex justify-between items-center mb-4">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-blue-400 animate-ping" />
            <span className="text-[10px] font-mono tracking-widest text-white/50">SPATIAL SCANNER v3.6</span>
          </div>
          <div className="px-2 py-0.5 rounded-full bg-white/5 border border-white/10 text-[9px] font-mono tracking-wider text-amber-400">
            {subsystemStatus}
          </div>
        </div>

        {/* Visual Engine Portal */}
        <div className="relative w-72 h-72 flex items-center justify-center overflow-hidden">
          
          {/* Scanning sweep bar (Active in scan mode) */}
          <AnimatePresence>
            {!isMorphed && (
              <motion.div
                initial={{ top: '0%' }}
                animate={{ top: '100%' }}
                transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
                className="absolute left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-blue-400/80 to-transparent shadow-[0_0_15px_rgba(37,99,235,0.8)] z-10 pointer-events-none"
              />
            )}
          </AnimatePresence>

          {/* Morph Target 1: The Interactive Scanning Globe */}
          <motion.div
            animate={{ 
              scale: isMorphed ? 0.35 : 1,
              opacity: isMorphed ? 0.15 : 1,
              y: isMorphed ? -40 : 0
            }}
            transition={{ type: 'spring', stiffness: 80, damping: 15 }}
            className="absolute inset-0 flex items-center justify-center pointer-events-none"
          >
            {/* Embedded custom SVG wireframe globe */}
            <svg 
              className="w-64 h-64 text-white/20" 
              viewBox="0 0 200 200" 
              fill="none" 
              style={{ transform: `rotate(${rotation}deg)` }}
            >
              {/* Outer boundary */}
              <circle cx="100" cy="100" r="90" stroke="currentColor" strokeWidth="0.75" strokeDasharray="3 3" />
              <circle cx="100" cy="100" r="80" stroke="currentColor" strokeWidth="0.5" />
              <circle cx="100" cy="100" r="60" stroke="currentColor" strokeWidth="0.25" />
              
              {/* Longitudinal ellipses */}
              <ellipse cx="100" cy="100" rx="90" ry="30" stroke="currentColor" strokeWidth="0.5" />
              <ellipse cx="100" cy="100" rx="30" ry="90" stroke="currentColor" strokeWidth="0.5" />
              <ellipse cx="100" cy="100" rx="90" ry="60" stroke="currentColor" strokeWidth="0.5" />
              <ellipse cx="100" cy="100" rx="60" ry="90" stroke="currentColor" strokeWidth="0.5" />

              {/* Equators */}
              <line x1="10" y1="100" x2="190" y2="100" stroke="currentColor" strokeWidth="0.5" />
              <line x1="100" y1="10" x2="100" y2="190" stroke="currentColor" strokeWidth="0.5" />

              {/* Scan point indicators */}
              <circle cx="45" cy="55" r="2.5" fill="#f59e0b" className="animate-pulse" />
              <circle cx="155" cy="145" r="2.5" fill="#3b82f6" />
              <circle cx="130" cy="65" r="2" fill="#fff" className="animate-ping" style={{ animationDuration: '3s' }} />
              <circle cx="70" cy="135" r="2" fill="#10b981" />
            </svg>

            {/* Orbit rings */}
            <div className="absolute w-60 h-60 border border-white/10 rounded-full animate-spin" style={{ animationDuration: '40s' }} />
            <div className="absolute w-52 h-24 border border-blue-400/10 rounded-full rotate-45 animate-pulse" />
            <div className="absolute w-24 h-52 border border-amber-400/10 rounded-full -rotate-45" />
          </motion.div>

          {/* Morph Target 2: The Polished Momentum 360 Logo Resolving */}
          <AnimatePresence>
            {isMorphed && (
              <motion.div
                initial={{ scale: 0.4, opacity: 0, rotate: -45 }}
                animate={{ scale: 1, opacity: 1, rotate: 0 }}
                exit={{ scale: 0.4, opacity: 0 }}
                transition={{ type: 'spring', stiffness: 100, damping: 15, delay: 0.1 }}
                className="absolute inset-0 flex flex-col items-center justify-center p-4 text-center"
              >
                {/* SVG recreates Momentum 360 Logo perfectly */}
                <svg className="w-28 h-28 mb-4 dropshadow-logo" viewBox="0 0 100 100" fill="none">
                  {/* Outer circle with spatial visuals style */}
                  <circle cx="50" cy="50" r="42" stroke="url(#blueGrad)" strokeWidth="4" />
                  <circle cx="50" cy="50" r="36" stroke="#fff" strokeWidth="1" strokeOpacity="0.2" fill="url(#circleAmbient)" />
                  
                  {/* Dynamic 'm' representing virtual camera, spatial flow */}
                  <path 
                    d="M 32 64 C 32 50, 40 38, 40 50 C 40 62, 48 50, 52 42 C 54 36, 58 35, 62 48 C 64 54, 68 64, 72 61" 
                    stroke="url(#goldGrad)" 
                    strokeWidth="6" 
                    strokeLinecap="round" 
                    fill="none" 
                  />
                  <path 
                    d="M 30 64 L 32 64 C 32 46, 40 38, 42 46 C 44 54, 48 48, 52 42" 
                    stroke="#fff" 
                    strokeWidth="1.5" 
                    strokeLinecap="round" 
                    fill="none" 
                  />

                  {/* Shimmery scan point */}
                  <circle cx="72" cy="61" r="2" fill="#fff" />

                  {/* Definitions */}
                  <defs>
                    <linearGradient id="blueGrad" x1="0" y1="0" x2="100" y2="100">
                      <stop offset="0%" stopColor="#2563eb" />
                      <stop offset="50%" stopColor="#3b82f6" />
                      <stop offset="100%" stopColor="#1d4ed8" />
                    </linearGradient>
                    <linearGradient id="goldGrad" x1="0" y1="0" x2="100" y2="100">
                      <stop offset="0%" stopColor="#fbbf24" />
                      <stop offset="100%" stopColor="#f59e0b" />
                    </linearGradient>
                    <radialGradient id="circleAmbient" cx="50%" cy="50%" r="50%">
                      <stop offset="0%" stopColor="rgba(37,99,235,0.15)" />
                      <stop offset="100%" stopColor="transparent" />
                    </radialGradient>
                  </defs>
                </svg>

                {/* Styled Text Falling Under the Logo */}
                <span className="text-xl font-bold font-sans text-white tracking-wide">
                  MOMENTUM <span className="text-amber-400">360</span>
                </span>
                <span className="text-[10px] font-mono uppercase tracking-[0.25em] text-white/50 mt-1">
                  Spatial Media Agency
                </span>
                
                {/* Visual success confirmation light */}
                <motion.div 
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ delay: 0.5, duration: 0.8 }}
                  className="w-32 h-0.5 bg-gradient-to-r from-transparent via-amber-400 to-transparent mt-3"
                />
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Morph Interactive Action Board */}
        <div className="w-full flex flex-col gap-3 mt-4 items-center">
          {!isMorphed ? (
            <button 
              onClick={triggerScanAndMorph}
              className="px-6 py-2.5 rounded-full bg-white/10 hover:bg-white/20 text-white font-mono text-xs tracking-widest flex items-center gap-2 transition-all duration-300 border border-white/20 cursor-pointer shadow-lg hover:shadow-blue-500/10 hover:border-blue-400"
            >
              <Scan className="w-4 h-4 text-blue-400 animate-pulse" />
              RESOLVE SPATIAL GLOBE
            </button>
          ) : (
            <button 
              onClick={resetMorph}
              className="px-6 py-2.5 rounded-full bg-white/5 hover:bg-white/10 text-white/60 hover:text-white font-mono text-xs tracking-widest flex items-center gap-2 transition-all duration-300 border border-white/10 cursor-pointer"
            >
              <Globe className="w-4 h-4 text-amber-400 animate-spin" style={{ animationDuration: '8s' }} />
              RE-ENGAGE 3D INTERFACE
            </button>
          )}
          
          <div className="flex gap-4 items-center justify-center mt-2 text-[9px] font-mono text-white/40">
            <span className="flex items-center gap-1">
              <Radio className="w-2.5 h-2.5 text-blue-400" /> WebGL fallback
            </span>
            <span>•</span>
            <span className="flex items-center gap-1">
              <Activity className="w-2.5 h-2.5 text-rose-400" /> 60 FPS scan
            </span>
          </div>
        </div>

      </div>
    </div>
  );
}
