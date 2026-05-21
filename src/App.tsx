/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useRef, useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { 
  Camera, Image, Film, Layers, Search, Code2, Store, Target, 
  Share2, ArrowRight, Play, Check, Navigation, Star, Map, Sparkles, Award, ExternalLink
} from 'lucide-react';

import Header from './components/Header';
import InteractiveGlobe from './components/InteractiveGlobe';
import InteractiveDashboard from './components/InteractiveDashboard';
import TourViewer from './components/TourViewer';
import CaseStudies from './components/CaseStudies';
import BlogGrid from './components/BlogGrid';
import ContactForm from './components/ContactForm';
import Footer from './components/Footer';

export default function App() {
  const contactFormRef = useRef<HTMLDivElement>(null);
  const [googleRankSim, setGoogleRankSim] = useState<number>(5);
  const [googleStatus, setGoogleStatus] = useState<'optimizing' | 'success'>('optimizing');

  const scrollToContact = () => {
    contactFormRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  // Simulation for "show up #1 on Google" widget
  useEffect(() => {
    const timer = setTimeout(() => {
      setGoogleRankSim(1);
      setGoogleStatus('success');
    }, 4000);
    return () => clearTimeout(timer);
  }, []);

  const coreServices = [
    {
      id: 1,
      name: 'Custom 360 Virtual Tours',
      icon: <Camera className="w-5 h-5 text-amber-400" />,
      copy: 'Give your audience an immersive experience with interactive 360° virtual tours that showcase your space from every angle.'
    },
    {
      id: 2,
      name: 'Photography',
      icon: <Image className="w-5 h-5 text-amber-400" />,
      copy: 'Capture stunning, high-quality images that highlight your brand, property, or products with professional photography services.'
    },
    {
      id: 3,
      name: 'HD Videography',
      icon: <Film className="w-5 h-5 text-amber-400" />,
      copy: 'Engage your audience with crisp, high-definition videos that tell your story and bring your vision to life.'
    },
    {
      id: 4,
      name: '3D Renderings',
      icon: <Layers className="w-5 h-5 text-amber-400" />,
      copy: 'Bring concepts to reality with lifelike 3D renderings that showcase designs, properties, or products before they’re built.'
    },
    {
      id: 5,
      name: 'SEO',
      icon: <Search className="w-5 h-5 text-amber-400" />,
      copy: 'Boost your online visibility and drive organic traffic with expert SEO strategies tailored to rank your business higher on search engines.'
    },
    {
      id: 6,
      name: 'Web Development',
      icon: <Code2 className="w-5 h-5 text-amber-400" />,
      copy: 'Create a powerful, user-friendly website that enhances your online presence and delivers seamless user experiences.'
    },
    {
      id: 7,
      name: 'Google My Business Marketing',
      icon: <Store className="w-5 h-5 text-amber-400" />,
      copy: 'Optimize your Google Business Profile to attract more local customers, improve search rankings, and increase engagement.'
    },
    {
      id: 8,
      name: 'Google Ads Management',
      icon: <Target className="w-5 h-5 text-amber-400" />,
      copy: 'Maximize your ROI with targeted Google Ads campaigns designed to drive traffic, leads, and conversions.'
    },
    {
      id: 9,
      name: 'Social Media',
      icon: <Share2 className="w-5 h-5 text-amber-400" />,
      copy: 'Strengthen your brand and engage your audience with strategic social media marketing that builds trust and drives results.'
    }
  ];

  const awardList = [
    {
      id: 1,
      title: 'Fastest-growing Company on the INC. 5000 LIST',
      copy: 'In 2024, Momentum Digital was ranked as the 651st fastest-growing company on the Inc. 5000 list. Our results-driven team continues to grow each year, achieving success alongside our valued clients, partners, and dedicated professionals.'
    },
    {
      id: 2,
      title: 'Leading the Way in Digital Marketing Excellence',
      copy: 'By saving time and enhancing the customer experience, businesses can boost efficiency, increase revenue, and gain better reviews. A seamless process leads to higher satisfaction, stronger brand loyalty, and long-term success in a competitive market.'
    },
    {
      id: 3,
      title: 'Top Video Production Company AWARD',
      copy: 'Saving time and delivering a better customer experience leads to greater efficiency, higher satisfaction, and stronger brand loyalty. This results in increased revenue, improved reviews, and long-term success for businesses in today’s competitive market.'
    },
    {
      id: 4,
      title: 'Fastest Growing Company In 2023',
      copy: 'Momentum 360 is a premier content marketing agency based in Philadelphia, serving all 50 states and 10 countries. We specialize in virtual tours, photography, and video marketing for real estate and small businesses, driving engagement and growth.'
    }
  ];

  const testimonials = [
    {
      id: 1,
      name: 'Marcus Vance',
      role: 'VP of Lease Operations',
      company: 'Highrise Multi-Family Assets',
      quote: 'Momentum 360 revolutionized our digital property tours. Our lease conversion rates surged by 29% and remote sight-unseen applications are now common.'
    },
    {
      id: 2,
      name: 'Sarah Jenkins',
      role: 'Director of Marketing',
      company: 'Apex Retail Centers',
      quote: 'Exceptional. Combining Street View tours with localized SEO gave us a #1 Google Map position. Traffic is up 55% across all stores.'
    },
    {
      id: 3,
      name: 'Professor Aris Thorne',
      role: 'Dean of Student Relations',
      company: 'Sovereign University System',
      quote: 'Our immersive 3D virtual campus tour allows international applicants to experience student-life realistically. Dwell times are massive.'
    }
  ];

  return (
    <div className="relative min-h-screen text-slate-100 overflow-x-hidden">
      
      {/* Autoplay Loop Background Video */}
      <video
        autoPlay
        loop
        muted
        playsInline
        referrerPolicy="no-referrer"
        className="fixed inset-0 w-full h-full object-cover z-0 pointer-events-none"
        style={{ filter: 'brightness(0.35) contrast(1.1)' }}
      >
        <source
          src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260315_073750_51473149-4350-4920-ae24-c8214286f323.mp4"
          type="video/mp4"
        />
      </video>

      {/* Dynamic cinematic glass lighting overlays */}
      <div className="fixed inset-0 bg-gradient-to-b from-black/60 via-black/35 to-black/85 z-0 pointer-events-none" />

      {/* Floating Header */}
      <Header onScrollToContact={scrollToContact} />

      {/* Main Interactive Content */}
      <main className="relative z-10 pt-24 md:pt-32">
        
        {/* ================= HERO SECTION ================= */}
        <section id="hero" className="max-w-7xl mx-auto px-6 py-8 md:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Side Content Column */}
            <div className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10">
                <span className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-ping" />
                <span className="text-[10px] font-mono tracking-widest text-amber-400 uppercase">
                  Spatial Content Marketing Agency
                </span>
              </div>

              <h1 className="text-4xl md:text-5xl lg:text-6xl font-black font-sans text-white tracking-tight leading-none">
                Enhance Your Marketing With{' '}
                <span className="font-serif italic text-amber-400">Proven Strategies</span>
              </h1>

              <p className="text-sm md:text-base text-white/80 leading-relaxed font-sans max-w-xl">
                Virtual Tours, Photography, Videos, SEO, Social Media and More. We turn real-world physical spaces and corporate assets into immersive digital workflows.
              </p>

              {/* Call to Actions */}
              <div className="pt-4 flex flex-col sm:flex-row items-center gap-4">
                <a 
                  href="#tours"
                  className="w-full sm:w-auto px-8 py-4 rounded-full bg-amber-400 hover:bg-amber-300 text-neutral-950 font-sans font-bold text-xs tracking-widest uppercase text-center transition-all duration-300 hover:scale-105 cursor-pointer shadow-lg hover:shadow-amber-400/20"
                >
                  Explore Virtual Tours
                </a>
                <button
                  onClick={scrollToContact}
                  className="w-full sm:w-auto px-8 py-4 rounded-full bg-neutral-900/40 hover:bg-neutral-900/80 text-white border border-white/25 hover:border-white text-xs font-sans font-bold tracking-widest uppercase transition-all duration-300 cursor-pointer text-center"
                >
                  GET FREE ESTIMATE
                </button>
              </div>

              {/* Trust Section */}
              <div className="pt-8 border-t border-white/5 space-y-3">
                <p className="text-[10px] font-mono tracking-widest text-white/50 uppercase">
                  Trusted by thousands of Clients, including
                </p>

                {/* Styled Grayscale Glass Logos conforming to user request parameters */}
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {[
                    { label: 'Berkshire Hathaway HomeServices', sub: 'Broker Network' },
                    { label: 'Penn State University', sub: 'Academic Campuses' },
                    { label: 'Wells Fargo Real Estate', sub: 'Commercial Portfolio' },
                    { label: 'vyipptuw18zi', sub: 'Corporate Franchise' },
                    { label: 'oegj5xfc', sub: 'Global Scale Partner' },
                    { label: 'Unatitled-1 Media', sub: 'Regional Enterprise' }
                  ].map((logo, idx) => (
                    <div 
                      key={idx} 
                      className="p-3 rounded-lg bg-white/2 border border-white/5 backdrop-blur-sm shadow flex flex-col justify-center text-left"
                    >
                      <span className="text-[10px] font-sans font-extrabold text-white tracking-tight uppercase line-clamp-1">
                        {logo.label}
                      </span>
                      <span className="text-[8px] font-mono text-white/40 uppercase leading-none mt-0.5">
                        {logo.sub}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Side Double Column Visual Spread (Globe + Dashboard Combo) */}
            <div className="lg:col-span-6 flex flex-col gap-6">
              <InteractiveGlobe />
              <InteractiveDashboard />
            </div>

          </div>
        </section>


        {/* ================= INTRO SECTION ================= */}
        <section id="intro" className="py-16 bg-neutral-950/40 border-y border-white/5">
          <div className="max-w-7xl mx-auto px-6">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              
              {/* Text explanation */}
              <div className="lg:col-span-7 space-y-6">
                <span className="text-[10px] font-mono tracking-widest text-amber-400 uppercase">
                  Core Foundations
                </span>
                
                <h2 className="text-3xl md:text-4xl font-black text-white font-sans tracking-tight">
                  Momentum 360
                </h2>

                <p className="text-sm font-semibold text-white/80 leading-relaxed font-sans">
                  Are you struggling to create high-quality marketing materials and unsure how to leverage them online? You’re not alone, and we’re here to help.
                </p>

                <p className="text-xs text-white/60 leading-relaxed font-sans">
                  Momentum 360 is a leading content marketing agency based in Philadelphia, serving all 50 states and 10 countries. We specialize in Virtual Tours, Photography, Video Marketing, and digital solutions for real estate and small businesses, helping you stand out and succeed.
                </p>

                <div className="pt-2">
                  <button
                    onClick={scrollToContact}
                    className="px-6 py-3.5 rounded-full bg-white/5 hover:bg-white/10 text-white border border-white/15 text-xs font-mono tracking-widest uppercase transition-all duration-300 cursor-pointer"
                  >
                    SPEAK WITH A CONTENT EXPERT
                  </button>
                </div>
              </div>

              {/* Show up #1 on Google Interactive Simulation Widget */}
              <div className="lg:col-span-5">
                <div className="p-6 rounded-2xl liquid-glass-strong border border-white/5">
                  <div className="flex items-center justify-between border-b border-white/10 pb-3 mb-4">
                    <div className="flex items-center gap-1.5 text-xs font-mono text-white">
                      <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                      GOOGLE MAP ENGINE SIMULATION
                    </div>
                    <span className="text-[9px] font-mono text-white/40">GEO: PHILA METRO</span>
                  </div>

                  {/* Search query box */}
                  <div className="p-3 bg-neutral-900 rounded-lg text-xs font-sans text-white/70 border border-white/10 flex justify-between items-center mb-4">
                    <span>"commercial space near me with virtual tour"</span>
                    <Search className="w-4 h-4 text-white/35" />
                  </div>

                  {/* Listings mapping display */}
                  <div className="space-y-3">
                    <div className="p-2.5 rounded bg-white/2 border border-white/5 flex items-center justify-between text-xs opacity-40">
                      <span>5. Prime Properties LLC</span>
                      <span className="text-[10px] font-mono text-rose-400">No Interactive Media</span>
                    </div>
                    
                    <div className="p-2.5 rounded bg-white/2 border border-white/5 flex items-center justify-between text-xs opacity-50">
                      <span>4. Horizon Real Estate</span>
                      <span className="text-[10px] font-mono text-rose-400">Standard Photos Only</span>
                    </div>

                    <div className="p-2.5 rounded bg-white/2 border border-white/5 flex items-center justify-between text-xs opacity-70">
                      <span>2. Metro Hub Center</span>
                      <span className="text-[10px] font-mono text-amber-400">Standard Street View</span>
                    </div>

                    <div className="p-3.5 rounded-xl bg-amber-400/10 border border-amber-400/35 flex items-center justify-between text-xs font-semibold text-white shadow-lg shadow-amber-400/5 relative overflow-hidden">
                      <div className="absolute top-0 right-0 py-0.5 px-2 bg-amber-400 text-neutral-950 text-[8px] font-mono font-bold uppercase rounded-bl">
                        PROVEN #1 ROW
                      </div>
                      <div className="flex flex-col">
                        <span>1. Your Customized Space (Momentum Optimized)</span>
                        <span className="text-[9px] text-white/50 font-mono mt-0.5">Custom Virtual Tour + Pro HDR + Star Local SEO Schema</span>
                      </div>
                      <div className="flex items-center gap-1 shrink-0 text-amber-400">
                        <span className="text-xs">★★★★★</span>
                      </div>
                    </div>
                  </div>

                  {/* Metric display showing google rank progress */}
                  <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between text-[11px] font-mono">
                    <span className="text-white/40">SCAN STATUS:</span>
                    <span className={googleStatus === 'success' ? 'text-emerald-400 font-bold' : 'text-amber-400 font-bold'}>
                      {googleStatus === 'success' ? '✓ SHOW UP #1 ACTIVE' : 'OPTIMIZING GOOGLE MAP PACKS...'}
                    </span>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </section>


        {/* ================= 360 VIRTUAL TOURS SECTION ================= */}
        <section id="tours" className="py-16 max-w-7xl mx-auto px-6 scroll-mt-20">
          <div className="space-y-6 mb-12">
            <span className="text-[10px] font-mono tracking-widest text-amber-400 uppercase">
              Core Core Capability
            </span>
            <h2 className="text-3xl md:text-4xl font-black text-white font-sans tracking-tight">
              360 Virtual Tours
            </h2>
            <p className="text-sm md:text-base text-white/80 leading-relaxed font-sans max-w-3xl">
              Enhance your digital presence with high-quality 360° virtual tours. Seamlessly integrated with Google Street View, our tours boost visibility and SEO. From real estate to retail, we create immersive experiences that engage customers and showcase your space. We also offer photography, videography, and Google My Business optimization.
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <button
                onClick={scrollToContact}
                className="px-6 py-3 rounded-full bg-amber-400 hover:bg-amber-300 text-neutral-950 font-sans font-bold text-xs tracking-widest uppercase transition duration-200 cursor-pointer shadow-md hover:shadow-amber-400/20"
              >
                SPEAK WITH A CONTENT EXPERT
              </button>
              <span className="text-xs font-mono text-white/50">
                Explore our virtual tours in Philadelphia and beyond!
              </span>
            </div>
          </div>

          {/* Integrated interactive virtual tour map simulation */}
          <TourViewer />
        </section>


        {/* ================= CORE SERVICES SECTION ================= */}
        <section id="services" className="py-16 bg-neutral-950/40 border-y border-white/5">
          <div className="max-w-7xl mx-auto px-6">
            
            <div className="text-center mb-12">
              <span className="px-2.5 py-1 rounded bg-white/5 border border-white/10 text-[10px] font-mono tracking-widest text-amber-400">
                OUR PLAYBOOK
              </span>
              <h3 className="text-2xl md:text-3xl font-bold font-sans text-white tracking-tight mt-3">
                Explore our <span className="font-serif italic text-amber-400">Core Services</span>
              </h3>
              <p className="text-xs text-white/55 font-sans mt-2 max-w-lg mx-auto leading-relaxed">
                A unified ecosystem of custom digital media assets, photography, and advanced maps coordination built for conversions.
              </p>
            </div>

            {/* 9 core cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {coreServices.map((srv) => (
                <div 
                  key={srv.id}
                  className="group rounded-xl p-6 liquid-glass hover:bg-white/5 transition-all duration-300 flex flex-col justify-between min-h-[220px]"
                >
                  <div className="space-y-4">
                    <div className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center transition-transform group-hover:scale-110">
                      {srv.icon}
                    </div>
                    <div>
                      <h4 className="font-bold text-base text-white tracking-tight font-sans">
                        {srv.name}
                      </h4>
                      <p className="text-xs text-white/60 leading-relaxed mt-2 font-sans">
                        {srv.copy}
                      </p>
                    </div>
                  </div>

                  <div className="mt-6 pt-4 border-t border-white/5 flex items-center justify-between">
                    <button 
                      onClick={scrollToContact}
                      className="text-xs font-mono tracking-widest uppercase text-amber-400 hover:text-white transition-colors cursor-pointer"
                    >
                      DISCOVER
                    </button>
                    <ArrowRight className="w-4 h-4 text-white/20 group-hover:text-amber-400 group-hover:translate-x-1 transition duration-200" />
                  </div>
                </div>
              ))}
            </div>

          </div>
        </section>


        {/* ================= WATCH OUR SAMPLE VIDEO ================= */}
        <section id="sample-video" className="py-16 max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            <div className="lg:col-span-6 space-y-6">
              <span className="text-[10px] font-mono tracking-widest text-amber-400 uppercase">
                CONTENT IS REVENUE
              </span>
              <h2 className="text-3xl md:text-4xl font-black text-white font-sans tracking-tight">
                Watch Our <span className="font-serif italic text-amber-400">Sample Video</span>
              </h2>
              <blockquote className="text-lg font-medium text-white/95 border-l-2 border-amber-400 pl-4 py-1 leading-relaxed">
                "Businesses with better content attract 55% more website traffic, 41% more reviews and 29% more customers!"
              </blockquote>
              <p className="text-xs text-white/60 leading-relaxed font-sans">
                Professional-grade high fidelity videography tells your story immediately, eliminating commercial leasing friction and maximizing digital ROI.
              </p>
              <div>
                <button
                  onClick={scrollToContact}
                  className="px-8 py-3.5 rounded-full bg-amber-400 hover:bg-amber-300 text-neutral-950 font-sans font-bold text-xs tracking-widest uppercase transition-all duration-300 pointer-events-auto cursor-pointer"
                >
                  SPEAK WITH A CONTENT EXPERT
                </button>
              </div>
            </div>

            {/* Simulated premium play mockup */}
            <div className="lg:col-span-6">
              <div className="p-1 rounded-2xl bg-gradient-to-tr from-amber-400/25 to-blue-500/10 shadow-2xl overflow-hidden relative group">
                <div className="relative rounded-xl overflow-hidden aspect-video">
                  <img 
                    src="https://images.unsplash.com/photo-1573164713988-8665fc963095?auto=format&fit=crop&w=800&q=80" 
                    className="w-full h-full object-cover opacity-70 group-hover:scale-105 transition-all duration-700 pointer-events-none" 
                    alt="Camera setup in high-end restaurant workspace" 
                  />
                  
                  {/* Glass panel overlay with statistics indicators */}
                  <div className="absolute inset-0 bg-neutral-950/30 flex flex-col justify-between p-6">
                    <div className="flex justify-between items-start">
                      <span className="px-2 py-0.5 rounded bg-amber-400 text-neutral-950 text-[9px] font-mono font-bold tracking-wider">
                        PREMIUM HDR 4K
                      </span>
                      <div className="flex items-center gap-1 text-[10px] font-mono text-white">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                        AERIAL DRONE COMPATIBLE
                      </div>
                    </div>

                    <div className="flex items-center justify-center">
                      <button 
                        onClick={scrollToContact}
                        className="w-16 h-16 rounded-full bg-white text-neutral-950 flex items-center justify-center hover:bg-amber-400 hover:scale-110 transition duration-300 shadow-2xl shadow-amber-400/25 cursor-pointer"
                      >
                        <Play className="w-6 h-6 fill-neutral-950 ml-1" />
                      </button>
                    </div>

                    <div className="flex items-end justify-between text-[11px] font-mono text-white/90">
                      <span>MOMENTUM SPATIAL FILMS</span>
                      <span>03:20 HD</span>
                    </div>
                  </div>

                </div>
              </div>
            </div>

          </div>
        </section>


        {/* ================= RECENT AWARDS SECTION ================= */}
        <section id="awards" className="py-16 bg-neutral-950/40 border-y border-white/5">
          <div className="max-w-7xl mx-auto px-6">
            
            <div className="text-center mb-12">
              <span className="px-2.5 py-1 rounded bg-white/5 border border-white/10 text-[10px] font-mono tracking-widest text-amber-400">
                INDUSTRY VALIDATION
              </span>
              <h3 className="text-2xl md:text-3xl font-bold font-sans text-white tracking-tight mt-3">
                Recent Awards & <span className="font-serif italic text-amber-400">Achievements</span>
              </h3>
              <p className="text-xs text-white/55 font-sans mt-2 max-w-lg mx-auto leading-relaxed">
                Ranked and validated globally. Our metrics and client satisfaction standards are independently certified.
              </p>
            </div>

            {/* 4 Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {awardList.map((awd) => (
                <div 
                  key={awd.id}
                  className="p-6 rounded-xl liquid-glass flex flex-col justify-between min-h-[220px] transition-all duration-300 hover:shadow-2xl border border-white/5"
                >
                  <div className="space-y-3">
                    <div className="flex justify-between items-center text-xs font-mono text-white/40">
                      <Award className="w-5 h-5 text-amber-400" />
                      <span>INC. REGISTERED HONOREE</span>
                    </div>
                    <h4 className="font-bold text-base text-white font-sans mt-1">
                      {awd.title}
                    </h4>
                    <p className="text-xs text-white/60 leading-relaxed font-sans pt-1">
                      {awd.copy}
                    </p>
                  </div>

                  <div className="pt-4 mt-4 border-t border-white/5 flex justify-between items-center text-[10px] font-mono text-white/40">
                    <span>SECTOR STABILITY: CERTIFIED</span>
                    <span className="text-amber-400">ACTIVE STANDARD</span>
                  </div>
                </div>
              ))}
            </div>

          </div>
        </section>


        {/* ================= MARKETING CASE STUDIES ================= */}
        <section id="case-studies" className="py-16 max-w-7xl mx-auto px-6 scroll-mt-20">
          <CaseStudies />
        </section>


        {/* ================= TESTIMONIALS SECTION ================= */}
        <section id="testimonials" className="py-16 bg-neutral-950/40 border-y border-white/5">
          <div className="max-w-7xl mx-auto px-6">
            
            <div className="text-center mb-12">
              <span className="px-2.5 py-1 rounded bg-white/5 border border-white/10 text-[10px] font-mono tracking-widest text-amber-400">
                CLIENT DIALOGUES
              </span>
              <h3 className="text-2xl md:text-3xl font-bold font-sans text-white tracking-tight mt-3">
                Join Thousands of <span className="font-serif italic text-amber-400">Satisfied Customers</span>
              </h3>
              <p className="text-xs text-white/55 font-sans mt-2 max-w-lg mx-auto leading-relaxed">
                And See What They Have to Say About Us
              </p>
            </div>

            {/* Testimonials horizontal flex/grid layout */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {testimonials.map((test) => (
                <div 
                  key={test.id}
                  className="p-6 rounded-xl liquid-glass flex flex-col justify-between min-h-[200px]"
                >
                  <div className="space-y-4">
                    <div className="flex gap-1 text-amber-400 text-xs">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star key={i} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                      ))}
                    </div>
                    <p className="text-xs italic text-white/80 leading-relaxed font-sans">
                      "{test.quote}"
                    </p>
                  </div>

                  <div className="pt-4 border-t border-white/5 mt-4">
                    <div className="text-xs font-bold text-white font-sans">{test.name}</div>
                    <div className="text-[10px] font-mono text-white/40 mt-0.5 uppercase tracking-wider">
                      {test.role} • {test.company}
                    </div>
                  </div>
                </div>
              ))}
            </div>

          </div>
        </section>


        {/* ================= CONSULTATION FORM ================= */}
        <section ref={contactFormRef} id="contact" className="py-16 max-w-7xl mx-auto px-6 scroll-mt-24">
          <ContactForm />
        </section>


        {/* ================= BLOG CONTENT LISTS ================= */}
        <section id="blog" className="py-16 bg-neutral-950/40 border-t border-white/5 scroll-mt-20">
          <div className="max-w-7xl mx-auto px-6">
            <BlogGrid />
          </div>
        </section>

      </main>

      {/* Structured Footer */}
      <Footer onScrollToContact={scrollToContact} />

    </div>
  );
}
