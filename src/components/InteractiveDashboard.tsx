/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  BarChart3, Eye, TrendingUp, Sparkles, MapPin, 
  Calendar, Star, CheckCircle2, MessageSquare, Flame 
} from 'lucide-react';

export default function InteractiveDashboard() {
  const [activeTab, setActiveTab] = useState<'SEO' | 'CALENDAR' | 'BUSINESS'>('SEO');

  return (
    <div className="w-full h-full p-1 rounded-3xl liquid-glass-strong">
      <div className="p-6 flex flex-col gap-6">
        
        {/* Dashboard Top controller tabs */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-amber-400 animate-pulse" />
            <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-white">
              Momentum Client Console
            </h3>
          </div>
          
          <div className="flex bg-white/5 rounded-full p-1 border border-white/10">
            {(['SEO', 'CALENDAR', 'BUSINESS'] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-3 py-1 rounded-full text-[10px] font-mono tracking-wider uppercase transition-all duration-300 cursor-pointer ${
                  activeTab === tab 
                    ? 'bg-amber-400 text-neutral-900 font-bold' 
                    : 'text-white/60 hover:text-white hover:bg-white/5'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        {/* Dynamic Inner Panels with AnimatePresence */}
        <div className="min-h-[290px]">
          <AnimatePresence mode="wait">
            {activeTab === 'SEO' && (
              <motion.div
                key="seo"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
                className="grid grid-cols-1 md:grid-cols-2 gap-4"
              >
                {/* Traffic summary card */}
                <div className="p-4 rounded-xl liquid-glass flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between text-[11px] font-mono text-white/50 mb-2">
                      <span>ORGANIC SEO TRAFFIC</span>
                      <TrendingUp className="w-3.5 h-3.5 text-emerald-400" />
                    </div>
                    <div className="text-2xl font-bold font-sans text-white">12,846</div>
                    <div className="text-[10px] text-emerald-400 font-mono mt-1 flex items-center gap-1">
                      <span>▲ +25.6%</span>
                      <span className="text-white/40">vs previous month</span>
                    </div>
                  </div>

                  {/* SVG Line Graph */}
                  <div className="h-20 w-full mt-4">
                    <svg viewBox="0 0 100 30" width="100%" height="100%">
                      <defs>
                        <linearGradient id="chartGrad" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="rgba(245,158,11,0.3)" />
                          <stop offset="100%" stopColor="rgba(245,158,11,0)" />
                        </linearGradient>
                      </defs>
                      <path
                        d="M0 25 Q15 20, 30 15 T60 5 T90 10 T100 2"
                        fill="none"
                        stroke="#fbbf24"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                      />
                      <path
                        d="M0 25 Q15 20, 30 15 T60 5 T90 10 T100 2 L100 30 L0 30 Z"
                        fill="url(#chartGrad)"
                      />
                      <circle cx="100" cy="2" r="2.5" fill="#fff" />
                    </svg>
                  </div>
                </div>

                {/* Google listings indicator */}
                <div className="p-4 rounded-xl liquid-glass flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between text-[11px] font-mono text-white/50 mb-2">
                      <span>GOOGLE MY BUSINESS RATING</span>
                      <span className="text-amber-400 text-xs">★★★★★</span>
                    </div>
                    <div className="text-2xl font-bold font-sans text-white">4.9 <span className="text-xs text-white/40 font-normal">/ 5.0</span></div>
                    <div className="text-[10px] text-white/60 font-sans mt-0.5">342 verified reviews</div>
                  </div>

                  <div className="space-y-2 mt-4">
                    <div className="flex justify-between items-center text-[10px] font-mono">
                      <span className="text-white/70">Local Map Visibility</span>
                      <span className="text-amber-400 font-bold">#1 Philadelphia</span>
                    </div>
                    <div className="w-full bg-white/10 rounded-full h-1">
                      <div className="bg-amber-400 h-1 rounded-full w-[95%]" />
                    </div>
                    <div className="flex justify-between items-center text-[10px] font-mono">
                      <span className="text-white/70 font-sans">Brand Searches</span>
                      <span className="text-emerald-400 font-bold">+41% growth</span>
                    </div>
                  </div>
                </div>

                {/* Additional spatial SEO stats */}
                <div className="col-span-1 md:col-span-2 p-3 rounded-lg bg-white/5 border border-white/5 flex flex-wrap items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded bg-amber-400/10 flex items-center justify-center">
                      <Eye className="w-4 h-4 text-amber-400" />
                    </div>
                    <div>
                      <div className="text-[10px] font-mono text-white/40">CUSTOMER INTERACTION BOOST</div>
                      <div className="text-xs font-bold text-white font-sans">Immersive 3D Tours engage 3x longer than photos</div>
                    </div>
                  </div>
                  <div className="px-3 py-1 rounded bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-[10px] font-mono">
                    ACTIVE BOOST
                  </div>
                </div>
              </motion.div>
            )}

            {activeTab === 'CALENDAR' && (
              <motion.div
                key="calendar"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
                className="space-y-4"
              >
                <div className="p-4 rounded-xl liquid-glass">
                  <div className="flex justify-between items-center mb-4">
                    <h4 className="text-xs font-mono text-amber-400 flex items-center gap-2">
                      <Calendar className="w-4 h-4" /> CONTENT PUBLISHING STREAM
                    </h4>
                    <span className="text-[10px] font-mono text-white/50">WEEK 21 SCHEDULE</span>
                  </div>

                  {/* Styled content pipeline */}
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                    {[
                      { day: 'MON', status: 'COMPLETED', task: '360° Real Estate Shoot', label: '10 AM' },
                      { day: 'TUE', status: 'COMPLETED', task: 'Google Street View Sync', label: '2 PM' },
                      { day: 'WED', status: 'ACTIVE', task: 'HDR Video Premiere', label: 'Ongoing' },
                      { day: 'THU', status: 'PENDING', task: 'Local SEO Schema Roll', label: '9 AM' },
                    ].map((item, index) => (
                      <div 
                        key={index} 
                        className={`p-3 rounded-lg border flex flex-col justify-between h-24 transition-all duration-300 ${
                          item.status === 'ACTIVE' 
                            ? 'bg-amber-400/5 border-amber-400/30' 
                            : item.status === 'COMPLETED'
                              ? 'bg-white/5 border-white/10 opacity-70'
                              : 'bg-white/1 border-white/5 opacity-40'
                        }`}
                      >
                        <div className="flex justify-between items-center">
                          <span className="text-[10px] font-mono text-white/40">{item.day}</span>
                          <span className={`w-1.5 h-1.5 rounded-full ${
                            item.status === 'COMPLETED' ? 'bg-blue-400' : item.status === 'ACTIVE' ? 'bg-amber-400' : 'bg-neutral-600'
                          }`} />
                        </div>
                        <div>
                          <p className="text-[11px] font-sans text-white font-medium line-clamp-1">{item.task}</p>
                          <span className="text-[9px] font-mono text-amber-300">{item.label}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-amber-400/5 border border-amber-400/10 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Flame className="w-4 h-4 text-amber-400 animate-pulse" />
                    <span className="text-xs text-white/80 font-sans">
                      Next Capture Window: <strong className="text-white">Professional Videography & Aerial Drone</strong> for Commercial Space.
                    </span>
                  </div>
                </div>
              </motion.div>
            )}

            {activeTab === 'BUSINESS' && (
              <motion.div
                key="business"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
                className="space-y-4"
              >
                {/* Simulated Google Listing Card */}
                <div className="p-5 rounded-xl liquid-glass">
                  <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-white/10 pb-4 mb-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-blue-500/10 flex items-center justify-center">
                        <MapPin className="w-5 h-5 text-blue-400" />
                      </div>
                      <div>
                        <h4 className="text-sm font-bold text-white font-sans">Momentum 360 Headquarters</h4>
                        <p className="text-[10px] font-mono text-white/50">Philadelphia, PA — National Scale Provider</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <div className="flex text-amber-400 text-sm">★★★★★</div>
                      <span className="text-xs font-mono font-bold text-white">5.0 Star Rated Custom Media</span>
                    </div>
                  </div>

                  {/* Reviews carousel / items */}
                  <div className="space-y-3">
                    <div className="p-3 bg-white/5 rounded-lg border border-white/5">
                      <div className="flex justify-between items-center text-[11px] font-sans font-medium text-white/90 mb-1">
                        <span>"Amazing experience from start to finish!"</span>
                        <span className="text-amber-400 text-[10px]">★★★★★</span>
                      </div>
                      <p className="text-[10px] text-white/60 font-sans">
                        They built our virtual campus tour, coordinated all photography, and synchronized it directly to Google. Website organic traffic jumped by 55% in weeks.
                      </p>
                    </div>

                    <div className="p-3 bg-white/5 rounded-lg border border-white/5">
                      <div className="flex justify-between items-center text-[11px] font-sans font-medium text-white/90 mb-1">
                        <span>"Highly professional & incredibly responsive."</span>
                        <span className="text-amber-400 text-[10px]">★★★★★</span>
                      </div>
                      <p className="text-[10px] text-white/60 font-sans">
                        Outstanding virtual tours for our multi-family assets. Leads jumped and time-to-lease collapsed. Truly high-end visual product.
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Dashboard bottom branding block */}
        <div className="flex items-center justify-between border-t border-white/10 pt-4 text-[10px] font-mono text-white/40">
          <span>HOST: SECURE SSL CLOUD RUN</span>
          <span className="flex items-center gap-1">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
            LIVE LINK COMPRESSED 3D
          </span>
        </div>

      </div>
    </div>
  );
}
