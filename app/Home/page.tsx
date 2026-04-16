"use client";

import React, { useRef } from "react";
import Head from "next/head";
import { 
  motion, 
  useScroll, 
  useSpring, 
  useTransform, 
  useInView 
} from "framer-motion";
import { 
  ShoppingBag, 
  Menu as MenuIcon, 
  Waves, 
  UtensilsCrossed, 
  Star, 
  Facebook, 
  Instagram, 
  Send, 
  MapPin, 
  Phone, 
  Clock,
  Plus
} from "lucide-react";

// --- Components ---

const Navbar = () => (
  <nav className="fixed top-0 w-full z-50 bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl border-b border-orange-500/10">
    <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
      <div className="flex items-center gap-2 group cursor-pointer">
        <div className="w-10 h-10 bg-orange-500 rounded-xl flex items-center justify-center text-white rotate-12 group-hover:rotate-0 transition-transform">
          <Waves size={24} />
        </div>
        <span className="text-2xl font-black tracking-tighter text-slate-800 dark:text-white">
          Flavor<span className="text-orange-500">Wave</span>
        </span>
      </div>
      <div className="hidden md:flex items-center gap-8">
        {["Home", "Menu", "About"].map((item) => (
          <a key={item} href={`#${item.toLowerCase()}`} className="font-semibold text-slate-600 dark:text-slate-300 hover:text-orange-500 transition-colors">
            {item}
          </a>
        ))}
        <button className="bg-orange-500 text-white px-6 py-2.5 rounded-full font-bold hover:shadow-orange-500/40 hover:shadow-lg transition-all active:scale-95">
          Order Now
        </button>
      </div>
    </div>
  </nav>
);

const MenuCard = ({ title, price, description, image, side, color }: any) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: side === "left" ? -50 : 50 }}
      animate={isInView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={`relative flex w-full justify-center ${side === "left" ? "md:justify-start" : "md:justify-end"} mb-24`}
    >
      <div className="group w-full max-w-md bg-white dark:bg-slate-800 p-4 rounded-[2rem] shadow-2xl shadow-slate-200 dark:shadow-none border border-slate-100 dark:border-slate-700 hover:border-orange-500/50 transition-colors">
        <div className="relative h-56 overflow-hidden rounded-[1.5rem] mb-6">
          <img src={image} alt={title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
          <div className="absolute top-4 right-4 bg-white/90 backdrop-blur px-3 py-1 rounded-full font-bold text-orange-600 shadow-sm">
            ${price}
          </div>
        </div>
        <h3 className="text-2xl font-bold mb-2 text-slate-800 dark:text-white">{title}</h3>
        <p className="text-slate-500 dark:text-slate-400 mb-6 line-clamp-2">{description}</p>
        <button className={`w-full py-3 rounded-xl font-bold flex items-center justify-center gap-2 transition-all ${color}`}>
          <Plus size={20} /> Add to Cart
        </button>
      </div>
    </motion.div>
  );
};

// --- Main Page ---

export default function FlavorWave() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end end"]
  });

  const pathLength = useSpring(scrollYProgress, { stiffness: 400, damping: 90 });
  
  // Dragon head movement calculations
  const dragonY = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <div className="min-h-screen bg-[#fcfaf8] dark:bg-slate-950 font-sans text-slate-900 dark:text-slate-100 selection:bg-orange-500 selection:text-white">
      <Navbar />

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full -z-10 opacity-30">
          <div className="absolute top-20 left-10 w-72 h-72 bg-orange-300 rounded-full blur-[120px]" />
          <div className="absolute bottom-10 right-10 w-96 h-96 bg-blue-300 rounded-full blur-[120px]" />
        </div>

        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="inline-block py-2 px-5 rounded-full bg-orange-500/10 text-orange-600 font-bold text-sm mb-6 tracking-widest uppercase">
              🔥 Best in Tasty City
            </span>
            <h1 className="text-6xl lg:text-8xl font-black leading-[0.9] mb-8 tracking-tight">
              Ride the <br />
              <span className="text-orange-500 italic bg-gradient-to-r from-orange-500 to-amber-400 bg-clip-text text-transparent">Wave</span> <br />
              of Flavor.
            </h1>
            <p className="text-xl text-slate-600 dark:text-slate-400 mb-10 max-w-lg leading-relaxed">
              Global tastes, local soul. From hand-stretched sourdough pizzas to golden, buttery dosas.
            </p>
            <div className="flex flex-wrap gap-4">
              <button className="bg-slate-900 dark:bg-orange-500 text-white px-10 py-5 rounded-2xl font-bold text-lg hover:scale-105 transition-transform flex items-center gap-3 shadow-xl">
                Explore Menu <UtensilsCrossed size={20} />
              </button>
              <button className="px-10 py-5 rounded-2xl font-bold text-lg border-2 border-slate-200 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">
                Our Story
              </button>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
            className="relative"
          >
            <div className="absolute inset-0 bg-gradient-to-tr from-orange-500 to-blue-500 rounded-[3rem] rotate-6 blur-2xl opacity-20 animate-pulse" />
            <img 
              src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&q=80&w=1000" 
              alt="Hero Food" 
              className="relative z-10 w-full h-[600px] object-cover rounded-[3rem] shadow-2xl border-8 border-white dark:border-slate-800"
            />
          </motion.div>
        </div>
      </section>

      {/* Menu Section with Dragon Path */}
      <section id="menu" className="relative py-32" ref={containerRef}>
        <div className="max-w-7xl mx-auto px-6 text-center mb-24">
          <h2 className="text-5xl md:text-6xl font-black mb-6">Choose Your Vibe</h2>
          <p className="text-slate-500 text-lg">Follow the Dragon Path to discover global delicacies.</p>
        </div>

        <div className="relative max-w-5xl mx-auto px-6">
          {/* THE DRAGON SVG PATH */}
          <div className="absolute left-1/2 -translate-x-1/2 top-0 w-24 h-full pointer-events-none z-0">
            <svg width="100%" height="100%" viewBox="0 0 100 1000" preserveAspectRatio="none" className="overflow-visible">
              {/* Dragon Body (Back) */}
              <path 
                d="M50 0 Q 100 125 50 250 T 50 500 T 50 750 T 50 1000" 
                fill="none" 
                stroke="currentColor" 
                strokeWidth="4"
                className="text-slate-200 dark:text-slate-800"
              />
              {/* Dragon Body (Glow/Progress) */}
              <motion.path 
                d="M50 0 Q 100 125 50 250 T 50 500 T 50 750 T 50 1000" 
                fill="none" 
                stroke="url(#dragonGradient)" 
                strokeWidth="8"
                strokeLinecap="round"
                style={{ pathLength }}
              />
              <defs>
                <linearGradient id="dragonGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#f97316" />
                  <stop offset="100%" stopColor="#3b82f6" />
                </linearGradient>
              </defs>
            </svg>
            
            {/* DRAGON HEAD (The "Snake" part that moves) */}
            <motion.div 
              style={{ top: dragonY }}
              className="absolute left-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 bg-orange-500 rounded-full flex items-center justify-center shadow-lg shadow-orange-500/50 z-10 border-4 border-white dark:border-slate-900"
            >
               <span className="text-3xl">🐲</span>
               {/* Dragon Whiskers/Fins */}
               <div className="absolute -left-4 w-4 h-1 bg-orange-400 rounded-full" />
               <div className="absolute -right-4 w-4 h-1 bg-orange-400 rounded-full" />
            </motion.div>
          </div>

          {/* Menu Categories */}
          <div className="relative z-10">
            <MenuCard 
              title="Crispy Masala Dosa"
              price="12.99"
              description="Fermented rice crepes filled with spiced potato mash and served with fresh coconut chutney."
              image="https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&q=80&w=800"
              side="left"
              color="bg-orange-500 text-white hover:bg-orange-600"
            />
            <MenuCard 
              title="Truffle Mushroom Pizza"
              price="19.50"
              description="Wild mushrooms, truffle oil, fresh mozzarella, and a sprinkle of garden thyme on sourdough."
              image="https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&q=80&w=800"
              side="right"
              color="bg-blue-600 text-white hover:bg-blue-700"
            />
            <MenuCard 
              title="Creamy Pesto Pasta"
              price="16.00"
              description="House-made fettuccine tossed in a rich basil and pine nut pesto with sun-dried tomatoes."
              image="https://images.unsplash.com/photo-1473093226795-af9932fe5856?auto=format&fit=crop&q=80&w=800"
              side="left"
              color="bg-emerald-500 text-white hover:bg-emerald-600"
            />
            <MenuCard 
              title="Spiced Berry Spritz"
              price="8.50"
              description="A refreshing blend of forest berries, star anise, and sparkling mineral water."
              image="https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&q=80&w=800"
              side="right"
              color="bg-purple-500 text-white hover:bg-purple-600"
            />
          </div>
        </div>
      </section>

      {/* Floating Cart CTA */}
      <motion.div 
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        className="fixed bottom-8 right-8 z-50"
      >
        <button className="flex items-center gap-3 bg-slate-900 dark:bg-white text-white dark:text-slate-900 px-8 py-5 rounded-[2rem] font-black shadow-2xl transition-transform">
          <ShoppingBag size={24} />
          View Cart
          <span className="bg-orange-500 text-white text-xs w-6 h-6 rounded-full flex items-center justify-center">2</span>
        </button>
      </motion.div>

      {/* Footer */}
      <footer className="bg-slate-950 text-white pt-24 pb-12">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-12 pb-16 border-b border-slate-800">
            <div className="col-span-2">
              <div className="flex items-center gap-2 mb-8">
                <div className="w-8 h-8 bg-orange-500 rounded-lg flex items-center justify-center">
                  <Waves size={18} />
                </div>
                <span className="text-2xl font-black">FlavorWave</span>
              </div>
              <p className="text-slate-400 max-w-sm text-lg leading-relaxed">
                Bringing the world to your plate. We believe in bold spices, fresh ingredients, and the joy of a good meal.
              </p>
            </div>
            <div>
              <h4 className="font-bold text-orange-500 uppercase tracking-widest text-sm mb-6">Contact</h4>
              <ul className="space-y-4 text-slate-300">
                <li className="flex items-center gap-3"><MapPin size={18} /> 123 Flavor Lane, Tasty City</li>
                <li className="flex items-center gap-3"><Phone size={18} /> (555) 123-4567</li>
                <li className="flex items-center gap-3"><Clock size={18} /> 11am - 10pm Daily</li>
              </ul>
            </div>
            <div className="flex flex-col items-end">
              <h4 className="font-bold text-orange-500 uppercase tracking-widest text-sm mb-6 w-full text-left md:text-right">Socials</h4>
              <div className="flex gap-4">
                <a href="#" className="p-3 bg-slate-900 rounded-xl hover:bg-orange-500 transition-colors"><Instagram size={20} /></a>
                <a href="#" className="p-3 bg-slate-900 rounded-xl hover:bg-orange-500 transition-colors"><Facebook size={20} /></a>
                <a href="#" className="p-3 bg-slate-900 rounded-xl hover:bg-orange-500 transition-colors"><Send size={20} /></a>
              </div>
            </div>
          </div>
          <p className="text-center pt-8 text-slate-500 text-sm">© 2026 FlavorWave Restaurant Group. Crafted with passion.</p>
        </div>
      </footer>
    </div>
  );
}