// app/page.tsx
"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, CheckCircle2, Users, Trophy, Target, Menu } from 'lucide-react';

// Custom distinctive colors as CSS variables would usually go in tailwind.config.js
// Primary Red: #D21F3C | Bone White: #F9F8F6 | Ink Black: #1A1A1A

const staggerContainer = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.15, delayChildren: 0.3 }
  }
};

const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } }
};

export default function NTCLanding() {
  return (
    <div className="min-h-screen bg-[#F9F8F6] text-[#1A1A1A] selection:bg-[#D21F3C] selection:text-white overflow-x-hidden">
      
      {/* --- NAVIGATION --- */}
      <nav className="fixed top-0 w-full z-50 mix-blend-difference px-6 py-8 flex justify-between items-end">
        <div className="flex flex-col">
          <span className="text-white text-3xl font-black tracking-tighter leading-none">NTC.</span>
          <span className="text-white text-[10px] tracking-[0.3em] font-bold uppercase">Coaching Elite</span>
        </div>
        <div className="hidden md:flex gap-12 text-white/80 uppercase text-xs font-bold tracking-widest">
          <a href="#" className="hover:text-[#D21F3C] transition-colors">Methodology</a>
          <a href="#" className="hover:text-[#D21F3C] transition-colors">Programs</a>
          <a href="#" className="hover:text-[#D21F3C] transition-colors">Success Stories</a>
        </div>
        <button className="p-2 bg-[#D21F3C] text-white">
          <Menu size={24} />
        </button>
      </nav>

      {/* --- HERO SECTION --- */}
      <section className="relative pt-44 pb-20 px-6 max-w-7xl mx-auto">
        <motion.div 
          variants={staggerContainer}
          initial="hidden"
          animate="show"
          className="grid grid-cols-1 lg:grid-cols-12 gap-8"
        >
          <motion.div variants={fadeInUp} className="lg:col-span-8">
            <h1 className="text-[clamp(3.5rem,12vw,9rem)] leading-[0.85] font-black tracking-tighter uppercase italic italic-shift">
              Precision <br /> 
              <span className="text-[#D21F3C]">Coaching</span> <br /> 
              For Impact.
            </h1>
          </motion.div>
          
          <motion.div variants={fadeInUp} className="lg:col-span-4 flex flex-col justify-end pb-4">
            <div className="h-[2px] w-24 bg-[#D21F3C] mb-8" />
            <p className="text-xl leading-relaxed font-medium max-w-sm">
              NTC is not a template. We provide rigorous, high-performance coaching for individuals who demand more than average results.
            </p>
            <button className="mt-8 group flex items-center gap-4 text-xs font-black uppercase tracking-[0.2em] border-b-2 border-[#1A1A1A] w-fit pb-2 transition-all hover:border-[#D21F3C] hover:text-[#D21F3C]">
              Apply for Intake <ArrowUpRight className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
            </button>
          </motion.div>
        </motion.div>
      </section>

      {/* --- STATIC GRID DISPLAY --- */}
      <section className="border-y border-[#1A1A1A]/10 bg-white">
        <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[#1A1A1A]/10">
          {[
            { label: "01", title: "Strategy", desc: "Architecture-level planning for career and life pivots." },
            { label: "02", title: "Discipline", desc: "Building the psychological infrastructure for growth." },
            { label: "03", title: "Scale", desc: "Exponential systems to multiply your personal output." }
          ].map((item, i) => (
            <motion.div 
              whileHover={{ backgroundColor: '#D21F3C', color: '#F9F8F6' }}
              key={i} 
              className="p-12 transition-colors duration-500 cursor-default group"
            >
              <span className="text-xs font-bold block mb-12 opacity-40 group-hover:opacity-100">{item.label}</span>
              <h3 className="text-4xl font-black uppercase tracking-tighter mb-4">{item.title}</h3>
              <p className="text-sm leading-relaxed opacity-70 group-hover:opacity-100">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* --- THE RED BLOCK (IMPACT) --- */}
      <section className="bg-[#D21F3C] text-[#F9F8F6] py-32 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start md:items-end gap-12">
          <div className="max-w-2xl">
            <h2 className="text-5xl md:text-7xl font-black uppercase tracking-tighter leading-none mb-8">
              We don't coach everyone. <br /> Only the committed.
            </h2>
            <div className="grid grid-cols-2 gap-8 mt-16">
              <div>
                <span className="text-4xl font-black block tracking-tighter">94%</span>
                <span className="text-[10px] uppercase font-bold tracking-widest opacity-70">Success Rate</span>
              </div>
              <div>
                <span className="text-4xl font-black block tracking-tighter">12k+</span>
                <span className="text-[10px] uppercase font-bold tracking-widest opacity-70">Hours Logged</span>
              </div>
            </div>
          </div>
          <div className="bg-[#1A1A1A] p-1 w-full md:w-auto self-stretch md:self-auto flex items-center justify-center aspect-square md:h-64">
             <div className="border border-[#D21F3C]/30 w-full h-full flex flex-col items-center justify-center p-8 text-center">
                <Target size={40} className="mb-4 text-[#D21F3C]" />
                <span className="text-xs font-bold uppercase tracking-widest">Next Cohort</span>
                <span className="text-2xl font-black uppercase italic tracking-tighter mt-1 text-white">March 2026</span>
             </div>
          </div>
        </div>
      </section>

      {/* --- FOOTER --- */}
      <footer className="py-20 px-6 max-w-7xl mx-auto border-t border-[#1A1A1A]/10 mt-20">
        <div className="flex flex-col md:flex-row justify-between items-start gap-12">
          <div className="text-6xl font-black tracking-tighter text-[#D21F3C]">NTC.</div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-16">
            <div className="flex flex-col gap-4 text-xs font-bold uppercase tracking-widest">
              <span className="opacity-30">Socials</span>
              <a href="#">Instagram</a>
              <a href="#">LinkedIn</a>
              <a href="#">Twitter</a>
            </div>
            <div className="flex flex-col gap-4 text-xs font-bold uppercase tracking-widest">
              <span className="opacity-30">Privacy</span>
              <a href="#">Terms</a>
              <a href="#">Policy</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}