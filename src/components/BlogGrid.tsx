/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion } from 'motion/react';
import { BookOpen, ArrowUpRight, Youtube, Share2, Instagram, MessageCircle, ExternalLink, Play } from 'lucide-react';
import { BlogCard } from '../types';

export default function BlogGrid() {
  const blogArticles: BlogCard[] = [
    {
      id: 1,
      title: 'Evaluating the Cost of 360 Virtual Tours for Commercial Space',
      category: 'PRICING & ROI',
      readTime: '6 min read'
    },
    {
      id: 2,
      title: 'Why Modern Commercial Spaces Need Better Planning Before Renovation',
      category: 'STRATEGY',
      readTime: '8 min read'
    },
    {
      id: 3,
      title: 'Mistakes Sabotaging Your 360 Virtual Tours on MLS',
      category: 'REAL ESTATE',
      readTime: '5 min read'
    },
    {
      id: 4,
      title: 'Virtual Campus Tours for Universities Competing on Experience',
      category: 'HIGHER EDUCATION',
      readTime: '10 min read'
    },
    {
      id: 5,
      title: '3D Virtual Tours to Cut Time-to-Lease for Multi-Tenant Commercial Properties',
      category: 'COMMERCIAL LEASING',
      readTime: '7 min read'
    },
    {
      id: 6,
      title: 'From Virtual Tours to Virtual Transactions: How Immersive Experiences Increase Online Conversion Rates',
      category: 'CONVERSION RATE OPTIMIZATION',
      readTime: '9 min read'
    }
  ];

  return (
    <div className="space-y-16">
      
      {/* Blog Container section */}
      <div>
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
          <div>
            <span className="px-2.5 py-1 rounded bg-white/5 border border-white/10 text-[10px] font-mono tracking-widest text-amber-400">
              ARTICLES & GUIDES
            </span>
            <h3 className="text-2xl md:text-3xl font-bold font-sans text-white tracking-tight mt-3">
              Get The Latest Insights
            </h3>
          </div>
          <div className="text-[11px] font-mono text-white/50">
            SHOWING 6 FEATURED PAPERS
          </div>
        </div>

        {/* 6 Grid items */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {blogArticles.map((article) => (
            <div 
              key={article.id}
              className="group relative rounded-xl liquid-glass hover:bg-white/5 transition-all duration-300 flex flex-col justify-between p-6 min-h-[220px] cursor-pointer hover:shadow-2xl hover:shadow-white/5 border border-white/5"
            >
              <div>
                <div className="flex justify-between items-center text-[9px] font-mono mb-4 text-white/50">
                  <span className="text-amber-400 font-bold tracking-wider">{article.category}</span>
                  <span>{article.readTime}</span>
                </div>
                
                <h4 className="text-sm font-bold text-white group-hover:text-amber-300 transition-colors font-sans leading-snug">
                  {article.title}
                </h4>
              </div>

              <div className="mt-6 pt-4 border-t border-white/5 flex items-center justify-between">
                <span className="text-xs font-mono tracking-wider text-white/80 group-hover:text-white transition-colors">
                  Read More »
                </span>
                <ArrowUpRight className="w-4 h-4 text-white/30 group-hover:text-amber-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Media Channels split: YouTube + Follow Us */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-6 border-t border-white/10">
        
        {/* YouTube Section */}
        <div className="lg:col-span-7 space-y-4">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-red-500/10 flex items-center justify-center">
              <Youtube className="w-4 h-4 text-red-500" />
            </div>
            <h4 className="text-xs font-mono uppercase tracking-[0.2em] text-white">
              Latest From YouTube
            </h4>
          </div>

          <div className="relative rounded-xl overflow-hidden aspect-video max-w-xl group pointer-events-none">
            {/* Mock high-end Youtube player */}
            <img 
              src="https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=800&q=80" 
              className="w-full h-full object-cover opacity-60 group-hover:opacity-85 transition duration-500" 
              alt="Momentum 360 space scan" 
            />
            <div className="absolute inset-0 bg-neutral-950/40 flex items-center justify-center">
              <div className="w-14 h-14 rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center text-white group-hover:scale-110 transition duration-300 shadow-2xl">
                <Play className="w-6 h-6 fill-white ml-0.5" />
              </div>
            </div>
            <div className="absolute bottom-4 left-4 right-4 bg-black/80 backdrop-blur-md p-3 rounded-lg border border-white/10 text-xs font-sans text-white/90">
              <div className="font-bold">Momentum 360 | Spatial Marketing Solutions Showcase</div>
              <div className="text-[10px] text-white/50 font-mono mt-0.5">3.5K Views • Streamed 60 FPS HDR</div>
            </div>
          </div>
        </div>

        {/* Follow channels */}
        <div className="lg:col-span-5 flex flex-col justify-between">
          <div>
            <h4 className="text-xs font-mono uppercase tracking-[0.2em] text-white mb-4">
              Follow Us
            </h4>
            <p className="text-xs text-white/60 leading-relaxed font-sans max-w-sm mb-6">
              Connect with our national creative network. We display real-time photography, 3D renderings, drone spatial maps, and digital SEO breakdowns daily.
            </p>

            {/* Structured channel badges */}
            <div className="grid grid-cols-2 gap-3 max-w-sm">
              <a 
                href="https://instagram.com" 
                target="_blank" 
                rel="noreferrer"
                className="p-3 bg-white/5 rounded-lg border border-white/5 hover:border-amber-400/20 transition flex items-center gap-3"
              >
                <div className="w-7 h-7 bg-white/5 rounded flex items-center justify-center text-amber-400">
                  <Instagram className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-[10px] font-mono text-white/50">INSTAGRAM</div>
                  <div className="text-xs font-bold text-white">@momentum360</div>
                </div>
              </a>

              <a 
                href="https://linkedin.com" 
                target="_blank" 
                rel="noreferrer"
                className="p-3 bg-white/5 rounded-lg border border-white/5 hover:border-blue-400/20 transition flex items-center gap-3"
              >
                <div className="w-7 h-7 bg-white/5 rounded flex items-center justify-center text-blue-400">
                  <Share2 className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-[10px] font-mono text-white/50">LINKEDIN</div>
                  <div className="text-xs font-bold text-white">Momentum 360</div>
                </div>
              </a>
            </div>
          </div>

          <div className="p-3 rounded bg-amber-400/5 border border-amber-400/10 text-[10px] font-mono text-white/50 flex items-center gap-2 mt-6">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
            Active content marketing agency across all 50 states and 10 countries.
          </div>
        </div>

      </div>

    </div>
  );
}
