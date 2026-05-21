/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  RotateCw, Plus, Minus, Maximize2, MapPin, 
  Layers, Sparkles, Navigation, Info, Eye 
} from 'lucide-react';

interface Scene {
  id: string;
  name: string;
  location: string;
  bgUrl: string;
  hotspots: {
    x: number;
    y: number;
    title: string;
    details: string;
    type: 'camera' | 'info' | 'marker';
  }[];
}

export default function TourViewer() {
  const [activeSceneIndex, setActiveSceneIndex] = useState(0);
  const [selectedHotspot, setSelectedHotspot] = useState<{
    title: string;
    details: string;
    x: number;
    y: number;
  } | null>(null);
  const [panX, setPanX] = useState(0);
  const [zoom, setZoom] = useState(1);

  const scenes: Scene[] = [
    {
      id: 'loft',
      name: 'Philadelphia Creative Loft',
      location: '1500 Sansom St, Philadelphia',
      bgUrl: 'https://images.unsplash.com/photo-1541123437800-1bb1317badc2?auto=format&fit=crop&w=1200&q=80',
      hotspots: [
        { x: 35, y: 45, title: 'Spatial Matterport 3D Sensor', details: 'Scanned at 134 megapixels with custom volumetric resolution.', type: 'camera' },
        { x: 68, y: 55, title: 'Street View Connector', details: 'Integrated directly into local Google Business Listings with 1-click teleportation.', type: 'marker' },
        { x: 50, y: 30, title: 'SEO Geo-Tag Anchor', details: 'Geo-coordinates embedded in HTML schema to force rank on local map results.', type: 'info' }
      ]
    },
    {
      id: 'retail',
      name: 'Signature Retail Showroom',
      location: 'Chestnut Hill, PA',
      bgUrl: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1200&q=80',
      hotspots: [
        { x: 25, y: 50, title: 'Interactive Shop Tags', details: 'Customers can click individual racks to launch online store checkouts.', type: 'info' },
        { x: 75, y: 40, title: '360° Ambient HDR Lighting', details: 'Pro-grade high dynamic range imagery to capture accurate product tones.', type: 'camera' }
      ]
    },
    {
      id: 'campus',
      name: 'State College Tech Center',
      location: 'University Park, PA',
      bgUrl: 'https://images.unsplash.com/photo-1498243691581-b148c5c3ef44?auto=format&fit=crop&w=1200&q=80',
      hotspots: [
        { x: 40, y: 35, title: 'Virtual Campus Welcome Center', details: 'Interactive guides and custom videos welcome potential applicants.', type: 'marker' },
        { x: 60, y: 60, title: 'High Density 3D Rendering', details: 'Shows physical architecture overlays directly onto physical spaces.', type: 'info' }
      ]
    }
  ];

  const currentScene = scenes[activeSceneIndex];

  // Mouse pan simulation
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const percentage = (x / rect.width - 0.5) * -40; // max 20px offset
    setPanX(percentage);
  };

  const handleMouseLeave = () => {
    setPanX(0);
  };

  const handleZoom = (direction: 'in' | 'out') => {
    if (direction === 'in') {
      setZoom((prev) => Math.min(prev + 0.15, 1.4));
    } else {
      setZoom((prev) => Math.max(prev - 0.15, 0.85));
    }
  };

  return (
    <div className="w-full h-full rounded-2xl liquid-glass overflow-hidden flex flex-col md:flex-row shadow-[0_30px_60px_rgba(0,0,0,0.5)] border border-white/5">
      
      {/* 360 Viewer active viewport */}
      <div 
        className="flex-1 relative min-h-[400px] h-[450px] overflow-hidden group cursor-all-scroll"
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
      >
        {/* Real-time background imagery simulating 360 rotation with perspective zoom */}
        <div 
          className="absolute inset-0 transition-all duration-300 ease-out origin-center"
          style={{ 
            backgroundImage: `url(${currentScene.bgUrl})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            transform: `scale(${zoom}) translateX(${panX}px) translateZ(0)`,
          }}
        />

        {/* Cinematic dark tint filter */}
        <div className="absolute inset-0 bg-neutral-950/25 pointer-events-none group-hover:bg-neutral-950/15 transition-all duration-500" />

        {/* Hotspot overlays */}
        {currentScene.hotspots.map((spot, i) => (
          <button
            key={i}
            onClick={() => setSelectedHotspot(spot)}
            className="absolute p-2 rounded-full cursor-pointer group/spot transition-all duration-300 transform -translate-x-1/2 -translate-y-1/2"
            style={{ 
              left: `${spot.x}%`, 
              top: `${spot.y}%`,
              transform: `translate(-50%, -50%) scale(${1 / zoom})`
            }}
          >
            {/* Pulsing focal ring */}
            <span className="absolute inset-0 rounded-full border border-amber-400 animate-ping opacity-75" />
            
            {/* Solid camera marker */}
            <div className="relative w-7 h-7 bg-amber-400 rounded-full flex items-center justify-center text-neutral-950 shadow-lg group-hover/spot:bg-white group-hover/spot:text-black transition-all">
              <Sparkles className="w-3.5 h-3.5 text-neutral-950" />
            </div>

            {/* Hover tooltip hint */}
            <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 px-3 py-1 rounded bg-black/85 text-[10px] font-mono tracking-wider text-white whitespace-nowrap opacity-0 group-hover/spot:opacity-100 transition-opacity pointer-events-none border border-white/10">
              {spot.title}
            </div>
          </button>
        ))}

        {/* Hotspot details popover overlay inside the stage */}
        <AnimatePresence>
          {selectedHotspot && (
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.95 }}
              className="absolute bottom-4 left-4 right-4 md:left-6 md:right-auto md:max-w-xs p-5 rounded-xl liquid-glass-strong z-20 border border-white/10"
            >
              <div className="flex justify-between items-start">
                <h5 className="text-xs font-mono font-bold uppercase text-amber-400 tracking-wider">
                  {selectedHotspot.title}
                </h5>
                <button 
                  onClick={() => setSelectedHotspot(null)}
                  className="text-white/40 hover:text-white text-xs font-mono cursor-pointer"
                >
                  ✕
                </button>
              </div>
              <p className="text-[11px] text-white/80 font-sans mt-2 leading-relaxed">
                {selectedHotspot.details}
              </p>
              <div className="flex items-center gap-1.5 mt-3 text-[10px] font-mono text-emerald-400">
                <Eye className="w-3.5 h-3.5" /> Client Portal Sync Live
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Interactive Viewer Utilities toolbar and spatial HUD indicators */}
        <div className="absolute top-4 right-4 flex flex-col gap-2 z-10 p-1 rounded-lg bg-neutral-950/60 backdrop-blur-sm border border-white/10">
          <button 
            onClick={() => handleZoom('in')} 
            className="p-2 text-white/80 hover:text-white hover:bg-white/10 rounded transition cursor-pointer"
            title="Spatially Zoom In"
          >
            <Plus className="w-4 h-4" />
          </button>
          <button 
            onClick={() => handleZoom('out')} 
            className="p-2 text-white/80 hover:text-white hover:bg-white/10 rounded transition cursor-pointer"
            title="Spatially Zoom Out"
          >
            <Minus className="w-4 h-4" />
          </button>
          <div className="h-px bg-white/10 my-1" />
          <button 
            onClick={() => {
              setZoom(1);
              setPanX(0);
              setSelectedHotspot(null);
            }} 
            className="p-2 text-white/80 hover:text-white hover:bg-white/10 rounded transition cursor-pointer"
            title="Reset Panning Matrix"
          >
            <RotateCw className="w-4 h-4" />
          </button>
        </div>

        {/* Viewport footer watermark */}
        <div className="absolute top-4 left-4 flex items-center gap-2 p-1.5 rounded bg-neutral-950/60 backdrop-blur-sm border border-white/10">
          <MapPin className="w-3.5 h-3.5 text-red-400" />
          <span className="text-[10px] font-mono tracking-widest text-white/95">{currentScene.name}</span>
        </div>

        <div className="absolute bottom-4 right-4 flex items-center gap-1.5 px-2 py-1 rounded bg-black/60 text-[9px] font-mono text-white/50 tracking-widest uppercase">
          <Navigation className="w-3 h-3 text-emerald-400 animate-pulse" /> Drag mouse to pan spatial zone
        </div>
      </div>

      {/* Controller section listing areas */}
      <div className="w-full md:w-80 p-6 bg-neutral-950/90 border-t md:border-t-0 md:border-l border-white/10 flex flex-col justify-between">
        <div className="space-y-4">
          <div className="text-[10px] font-mono uppercase tracking-[0.2em] text-amber-400">
            ACTIVE PORTFOLIO
          </div>
          
          <h4 className="text-lg font-bold text-white font-sans tracking-tight">
            Immersive Google-Powered Spatial Media
          </h4>

          <p className="text-xs text-white/60 leading-relaxed font-sans mt-2">
            Click hot spots directly in the display or cycle spaces below to verify our 360° virtual tour fidelity and Google Street View linkage.
          </p>

          {/* List of selectable scenes */}
          <div className="space-y-2 mt-4">
            {scenes.map((scene, index) => {
              const isActive = activeSceneIndex === index;
              return (
                <button
                  key={scene.id}
                  onClick={() => {
                    setActiveSceneIndex(index);
                    setSelectedHotspot(null);
                  }}
                  className={`w-full p-3.5 rounded-lg border text-left transition-all duration-300 flex items-center gap-3 cursor-pointer ${
                    isActive 
                      ? 'bg-amber-400/5 border-amber-400/30 shadow-[inset_0_1px_10px_rgba(245,158,11,0.05)]' 
                      : 'bg-white/5 border-white/5 hover:bg-white/10 hover:border-white/25'
                  }`}
                >
                  <div className={`w-8 h-8 rounded shrink-0 flex items-center justify-center ${
                    isActive ? 'bg-amber-400 text-neutral-950' : 'bg-white/5 text-white/60'
                  }`}>
                    <Layers className="w-3.5 h-3.5" />
                  </div>
                  <div>
                    <div className={`text-xs font-bold font-sans ${isActive ? 'text-amber-400' : 'text-white'}`}>
                      {scene.name}
                    </div>
                    <div className="text-[10px] font-mono text-white/40 mt-0.5 mt-0.5 leading-none">
                      {scene.location}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Core summary specs at bottom */}
        <div className="border-t border-white/10 pt-4 mt-6 space-y-2">
          <div className="flex justify-between items-center text-[10px] font-mono">
            <span className="text-white/40">RESOLUTION COMPRESSION</span>
            <span className="text-white/80">98.4% No latency</span>
          </div>
          <div className="flex justify-between items-center text-[10px] font-mono">
            <span className="text-white/40">COMPATIBLE NETWORKS</span>
            <span className="text-amber-400 font-bold">MLS, GMB, STREET VIEW</span>
          </div>
        </div>

      </div>
    </div>
  );
}
