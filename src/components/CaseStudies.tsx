/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { BarChart, Percent, Clock, MapPin, Eye, CheckCircle2 } from 'lucide-react';

interface CaseStudy {
  id: number;
  title: string;
  client: string;
  location: string;
  metric: string;
  metricLabel: string;
  description: string;
  beforeLabel: string;
  afterLabel: string;
  imageUrl: string;
}

export default function CaseStudies() {
  const [activeStudy, setActiveStudy] = useState(0);

  const studies: CaseStudy[] = [
    {
      id: 1,
      title: 'Virtual Campus Immersive Interactive Rollout',
      client: 'Penn State University Campus Ecosystem',
      location: 'State College, PA',
      metric: '+125%',
      metricLabel: 'Engagement Time Boost',
      description: 'Struggling to showcase distant campus amenities to out-of-state applicants, we built a fully spatial interactive walk-through connected explicitly to the GMB local listing. Applicant dwell times and open house signs increased immediately.',
      beforeLabel: 'Standard 2D static images',
      afterLabel: 'Interactive 360° virtual campus map'
    },
    {
      id: 2,
      title: 'Flagship Multi-Tenant Co-Working Loft Staging',
      client: 'Chestnut Commercial Workspace Group',
      location: 'Philadelphia, PA',
      metric: '-60%',
      metricLabel: 'Reduction in Time-to-Lease',
      description: 'For newly renovated prime commercial areas, we generated 3D renderings and matterport-guided scans allowing remote enterprise executives to inspect and measure desk areas with virtual laser tools beforehand.',
      beforeLabel: 'Empty physical rooms',
      afterLabel: 'Volumetrically staged 3D virtual tour library'
    },
    {
      id: 3,
      title: 'Multi-Location Automotive Franchise Google SEO',
      client: 'Vyipptuw Luxury Automotive',
      location: 'Philadelphia Area & NJ',
      metric: '+55%',
      metricLabel: 'Google Map Visit Surge',
      description: 'By capturing crisp HDR showroom content and integrating the tours directly inline with Google Street View API coordinates, local store rankings claimed the #1 Google positions across target zip codes.',
      beforeLabel: 'Low resolution owner-shot photos',
      afterLabel: 'Professional HDR virtual tours & Google optimized listings'
    }
  ];

  return (
    <div className="w-full">
      <div className="text-center mb-12">
        <span className="px-2.5 py-1 rounded bg-white/5 border border-white/10 text-[10px] font-mono tracking-widest text-amber-400">
          PROVEN CONVERSIONS
        </span>
        <h3 className="text-2xl md:text-3xl font-bold font-sans text-white tracking-tight mt-3">
          Marketing Case Studies
        </h3>
        <p className="text-xs text-white/55 font-sans mt-2 max-w-lg mx-auto leading-relaxed">
          See exactly how real companies leveraged professional virtual-tours, photography, and expert SEO mapping to claim top market share.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        
        {/* Navigation list (Left panel) */}
        <div className="lg:col-span-4 flex flex-col gap-3 justify-center">
          {studies.map((study, idx) => {
            const isSelected = activeStudy === idx;
            return (
              <button
                key={study.id}
                onClick={() => setActiveStudy(idx)}
                className={`w-full p-5 rounded-xl border text-left transition-all duration-300 relative cursor-pointer ${
                  isSelected 
                    ? 'bg-amber-400/5 border-amber-400/35 shadow-lg' 
                    : 'bg-white/5 border-white/5 hover:bg-white/10'
                }`}
              >
                <div className="flex justify-between items-start">
                  <span className="text-[9px] font-mono text-white/40">{study.location}</span>
                  {isSelected && <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />}
                </div>
                <h4 className={`text-sm font-bold font-sans mt-2 leading-tight ${isSelected ? 'text-amber-400' : 'text-white'}`}>
                  {study.title}
                </h4>
                <div className="text-xs font-mono text-white/50 mt-1 uppercase tracking-wider">
                  {study.client}
                </div>
              </button>
            );
          })}
        </div>

        {/* Selected Study display panel (Right panel) */}
        <div className="lg:col-span-8">
          <AnimatePresence mode="wait">
            {studies.map((study, idx) => {
              if (activeStudy !== idx) return null;
              return (
                <motion.div
                  key={study.id}
                  initial={{ opacity: 0, x: 15 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -15 }}
                  transition={{ duration: 0.3 }}
                  className="h-full rounded-2xl liquid-glass overflow-hidden flex flex-col justify-between p-6 md:p-8 border border-white/5"
                >
                  {/* Top visual summary parameters */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-center mb-6">
                    
                    {/* Key metric score badge */}
                    <div className="md:col-span-1 p-5 rounded-xl bg-amber-400/5 border border-amber-400/10 text-center flex flex-col justify-center h-28">
                      <div className="text-3xl font-extrabold text-amber-400 font-sans tracking-tight">
                        {study.metric}
                      </div>
                      <div className="text-[10px] font-mono uppercase tracking-wider text-white/60 mt-1">
                        {study.metricLabel}
                      </div>
                    </div>

                    {/* Explanatory description text */}
                    <div className="md:col-span-2 space-y-2">
                      <div className="flex items-center gap-1.5 text-[10px] font-mono text-white/40">
                        <MapPin className="w-3.5 h-3.5 text-amber-400" />
                        <span>LOCATED IN: {study.location}</span>
                      </div>
                      <h5 className="font-bold text-base text-white font-sans tracking-tight leading-snug">
                        {study.client}
                      </h5>
                      <p className="text-xs text-white/60 leading-relaxed font-sans">
                        {study.description}
                      </p>
                    </div>

                  </div>

                  {/* Before / After comparison matrix */}
                  <div className="pt-6 border-t border-white/10 space-y-4">
                    <div className="text-[10px] font-mono uppercase tracking-[0.2em] text-amber-400">
                      Transformation Comparison
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      
                      {/* Before tag block */}
                      <div className="p-4 rounded-lg bg-neutral-950/60 border border-neutral-800 flex flex-col justify-between min-h-[90px]">
                        <span className="text-[9px] font-mono text-white/30 uppercase tracking-widest">
                          Prior Static State
                        </span>
                        <p className="text-xs text-white/70 font-sans mt-2">
                          {study.beforeLabel}
                        </p>
                      </div>

                      {/* After value block */}
                      <div className="p-4 rounded-lg bg-emerald-500/5 border border-emerald-500/20 flex flex-col justify-between min-h-[90px]">
                        <div className="flex justify-between items-center">
                          <span className="text-[9px] font-mono text-emerald-400 uppercase tracking-widest font-bold">
                            Momentum REDESIGN STATUS
                          </span>
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                        </div>
                        <p className="text-xs text-emerald-300 font-semibold font-sans mt-2">
                          {study.afterLabel}
                        </p>
                      </div>

                    </div>
                  </div>

                  <div className="flex items-center justify-between text-[11px] font-mono text-white/40 mt-6 pt-4 border-t border-white/5">
                    <span>SECTOR TARGET MATCHED: 100%</span>
                    <span className="flex items-center gap-1.5">
                      <Eye className="w-4 h-4 text-amber-400 animate-pulse" /> SPATIAL DATA ENCRYPTED
                    </span>
                  </div>

                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>

      </div>

    </div>
  );
}
