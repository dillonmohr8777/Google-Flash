/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Send, CheckCircle2, PhoneCall, Building2, User, Globe2, Mail } from 'lucide-react';
import { LeadFormData } from '../types';

export default function ContactForm() {
  const [formData, setFormData] = useState<LeadFormData>({
    name: '',
    businessName: '',
    phone: '',
    email: '',
    website: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (error) setError(null);
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Core custom validation
    if (!formData.name || !formData.email || !formData.phone || !formData.businessName) {
      setError('Please fill in all required fields (Name, Business Name, Phone, and Email).');
      return;
    }

    setIsSubmitting(true);
    
    // Simulate real high-performing CRM sync backend API delay
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
    }, 1200);
  };

  const resetForm = () => {
    setFormData({
      name: '',
      businessName: '',
      phone: '',
      email: '',
      website: ''
    });
    setIsSubmitted(false);
  };

  return (
    <div className="w-full max-w-2xl mx-auto rounded-2xl liquid-glass-strong border border-white/5">
      <div className="p-8 md:p-12">
        
        <AnimatePresence mode="wait">
          {!isSubmitted ? (
            <motion.div
              key="form"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
            >
              <div className="text-center mb-8">
                <span className="text-[10px] font-mono uppercase tracking-[0.25em] text-amber-400">
                  GROW YOUR REVENUE
                </span>
                <h3 className="text-2xl md:text-3xl font-bold font-sans text-white tracking-tight mt-1">
                  Schedule Your Free Consultation
                </h3>
                <p className="text-xs text-white/55 font-sans mt-2 max-w-lg mx-auto leading-relaxed">
                  Our spatial marketing experts will analyze your current Google Business Profile, SEO tags, and local competitor visuals, delivering a custom deployment strategy.
                </p>
              </div>

              {error && (
                <div className="p-4 mb-6 rounded-lg bg-rose-500/10 border border-rose-500/20 text-rose-300 text-xs font-mono">
                  ⚠ {error}
                </div>
              )}

              <form onSubmit={handleFormSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  
                  {/* Name field */}
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-mono tracking-widest text-white/50 uppercase block">
                      Full Name *
                    </label>
                    <div className="relative">
                      <User className="w-4 h-4 text-white/30 absolute left-3.5 top-1/2 transform -translate-y-1/2" />
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        placeholder="e.g. Dillon Mohr"
                        className="w-full glass-input rounded-xl py-3 pl-10 pr-4"
                        required
                      />
                    </div>
                  </div>

                  {/* Business Name field */}
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-mono tracking-widest text-white/50 uppercase block">
                      Business Name *
                    </label>
                    <div className="relative">
                      <Building2 className="w-4 h-4 text-white/30 absolute left-3.5 top-1/2 transform -translate-y-1/2" />
                      <input
                        type="text"
                        name="businessName"
                        value={formData.businessName}
                        onChange={handleInputChange}
                        placeholder="e.g. Momentum Digital Labs"
                        className="w-full glass-input rounded-xl py-3 pl-10 pr-4"
                        required
                      />
                    </div>
                  </div>

                  {/* Phone field */}
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-mono tracking-widest text-white/50 uppercase block">
                      Phone Number *
                    </label>
                    <div className="relative">
                      <PhoneCall className="w-4 h-4 text-white/30 absolute left-3.5 top-1/2 transform -translate-y-1/2" />
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleInputChange}
                        placeholder="e.g. (215) 555-0199"
                        className="w-full glass-input rounded-xl py-3 pl-10 pr-4"
                        required
                      />
                    </div>
                  </div>

                  {/* Email Address field */}
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-mono tracking-widest text-white/50 uppercase block">
                      Email Address *
                    </label>
                    <div className="relative">
                      <Mail className="w-4 h-4 text-white/30 absolute left-3.5 top-1/2 transform -translate-y-1/2" />
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        placeholder="e.g. info@yourbusiness.com"
                        className="w-full glass-input rounded-xl py-3 pl-10 pr-4"
                        required
                      />
                    </div>
                  </div>

                  {/* Website field */}
                  <div className="col-span-1 md:col-span-2 space-y-1.5">
                    <label className="text-[10px] font-mono tracking-widest text-white/50 uppercase block">
                      Website URL (Optional)
                    </label>
                    <div className="relative">
                      <Globe2 className="w-4 h-4 text-white/30 absolute left-3.5 top-1/2 transform -translate-y-1/2" />
                      <input
                        type="url"
                        name="website"
                        value={formData.website}
                        onChange={handleInputChange}
                        placeholder="e.g. https://yourbusiness.com"
                        className="w-full glass-input rounded-xl py-3 pl-10 pr-4"
                      />
                    </div>
                  </div>

                </div>

                {/* SMS disclaimer */}
                <div className="p-4 bg-white/2 rounded-lg border border-white/5 text-[10px] font-sans text-white/50 leading-relaxed">
                  By submitting this form, you agree to receive occasional SMS updates from our company. You can opt out anytime.
                </div>

                {/* Submit trigger button */}
                <div className="pt-4 flex justify-center">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full sm:w-auto px-10 py-3.5 rounded-full bg-amber-400 hover:bg-amber-300 text-neutral-950 font-sans font-bold text-xs tracking-widest uppercase flex items-center justify-center gap-3 transition-all duration-300 hover:scale-105 cursor-pointer disabled:opacity-50"
                  >
                    {isSubmitting ? (
                      <span className="w-4 h-4 rounded-full border-2 border-dashed border-neutral-950 animate-spin" />
                    ) : (
                      <>
                        <Send className="w-4 h-4 text-neutral-950" />
                        INITIATE CONSOLIDATION ROUTINE
                      </>
                    )}
                  </button>
                </div>

              </form>
            </motion.div>
          ) : (
            <motion.div
              key="confirmation"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="text-center py-8"
            >
              <div className="w-16 h-16 bg-emerald-500/10 border border-emerald-500/25 rounded-full flex items-center justify-center mx-auto mb-6">
                <CheckCircle2 className="w-8 h-8 text-emerald-400" />
              </div>

              <span className="text-[10px] font-mono uppercase tracking-[0.25em] text-emerald-400">
                TRANSACTION EXECUTED
              </span>
              <h3 className="text-2xl font-bold font-sans text-white tracking-tight mt-2">
                Consultation Request Logged!
              </h3>
              
              <div className="max-w-md mx-auto my-6 p-6 rounded-xl liquid-glass border border-white/5 text-left text-xs space-y-3 font-sans text-white/80">
                <p className="text-[11px] font-mono text-white/40 border-b border-white/5 pb-2 uppercase tracking-wider">
                  Receipt Ledger
                </p>
                <div>
                  <strong className="text-white/40 font-mono text-[10px]">CLIENT:</strong> {formData.name}
                </div>
                <div>
                  <strong className="text-white/40 font-mono text-[10px]">COMPANY:</strong> {formData.businessName}
                </div>
                <div>
                  <strong className="text-white/40 font-mono text-[10px]">CONTACT PHONE:</strong> {formData.phone}
                </div>
                <div>
                  <strong className="text-white/40 font-mono text-[10px]">SECURED EMAIL:</strong> {formData.email}
                </div>
                {formData.website && (
                  <div>
                    <strong className="text-white/40 font-mono text-[10px]">AUDIT TARGET:</strong> {formData.website}
                  </div>
                )}
              </div>

              <p className="text-xs text-white/50 max-w-sm mx-auto leading-relaxed mt-4">
                Thank you for reaching out! A Momentum Content Expert will review your digital footprint and call you within 2 hours.
              </p>

              <button
                onClick={resetForm}
                className="mt-8 px-6 py-2 rounded-full border border-white/10 hover:border-white/20 text-white/60 hover:text-white text-xs font-mono tracking-widest uppercase transition-all duration-200 cursor-pointer"
              >
                LOG ANOTHER INQUIRY
              </button>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </div>
  );
}
