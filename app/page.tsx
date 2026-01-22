"use client";

import React, { useState, useEffect } from 'react';
import { 
  Shield, Star, Zap, MapPin, Phone, Instagram, 
  CheckCircle2, ArrowRight, Quote, Menu, X, ChevronDown, Play 
} from 'lucide-react';

/* --- DATA CONFIG --- */
const REVIEWS = [
  {
    name: "Rupesh Rajak",
    car: "Mahindra Scorpio N",
    text: "I recently had my car serviced at GLOSS GODS. Thoroughly impressed! Their attention to detail is exceptional.",
    rating: 5
  },
  {
    name: "Amit Verma",
    car: "BMW 3 Series",
    text: "Restored the shine on my 5-year-old car. The ceramic coating creates a mirror finish. Best in Jabalpur.",
    rating: 5
  },
  {
    name: "Vikram Singh",
    car: "Tata Safari",
    text: "Professional behavior. They explained the difference between TPU and TPH films honestly. No fake promises.",
    rating: 5
  }
];

const SERVICES = [
  {
    id: "ppf",
    title: "Paint Protection Film",
    price: "Premium TPU",
    desc: "Self-healing thermoplastic urethane film applied to painted surfaces. Protects against stone chips and abrasions.",
    icon: <Shield className="w-8 h-8 text-cyan-400" />
  },
  {
    id: "ceramic",
    title: "Ceramic Coating",
    price: "Crystal Shield",
    desc: "Chemical polymer solution creating a hydrophobic layer of protection and extreme gloss.",
    icon: <Zap className="w-8 h-8 text-cyan-400" />
  },
  {
    id: "wraps",
    title: "Custom Wraps",
    price: "Avery / 3M",
    desc: "Complete color change or custom livery design using premium vinyls. Transform the look completely.",
    icon: <Star className="w-8 h-8 text-cyan-400" />
  }
];

const GALLERY_IDS = ["DS7_657krlo", "DSCKTskCqpa", "DRzcXNoiiy_", "DPjH3njDwcZ", "DOibFZRirUl"];

export default function GlossGods() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="bg-[#050505] text-white font-sans selection:bg-cyan-500 selection:text-black overflow-x-hidden relative">
      
      {/* --- CSS ANIMATIONS --- */}
      <style jsx>{`
        @keyframes scroll {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-scroll {
          animation: scroll 30s linear infinite;
        }
        .animate-scroll:hover {
          animation-play-state: paused;
        }
        ::-webkit-scrollbar {
          width: 8px;
        }
        ::-webkit-scrollbar-track {
          background: #050505;
        }
        ::-webkit-scrollbar-thumb {
          background: #22d3ee; 
          border-radius: 4px;
        }
      `}</style>

      {/* --- NAVBAR --- */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled ? 'bg-[#050505]/90 backdrop-blur-md border-b border-white/10 py-4' : 'bg-transparent py-6'}`}>
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-cyan-500 to-blue-600 flex items-center justify-center font-black text-black text-xs shadow-[0_0_15px_rgba(34,211,238,0.5)]">
              GG
            </div>
            <span className="text-xl font-bold tracking-widest text-white">GLOSS GODS</span>
          </div>

          <div className="hidden md:flex items-center gap-10 text-xs font-bold tracking-[0.2em] text-gray-400 uppercase">
            {['Services', 'Gallery', 'Location'].map((item) => (
              <a key={item} href={`#${item.toLowerCase()}`} className="hover:text-cyan-400 transition-colors">
                {item}
              </a>
            ))}
            <button className="bg-white text-black px-6 py-3 rounded-sm font-bold hover:bg-cyan-400 transition-all duration-300 shadow-[0_0_20px_rgba(255,255,255,0.1)] hover:shadow-[0_0_30px_rgba(34,211,238,0.4)]">
              BOOK SLOT
            </button>
          </div>

          <button className="md:hidden text-white" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
        
        {isMenuOpen && (
          <div className="absolute top-full left-0 w-full bg-[#0a0a0a] border-t border-white/10 p-6 flex flex-col gap-6 shadow-2xl">
             {['Services', 'Gallery', 'Location'].map((item) => (
               <a key={item} href={`#${item.toLowerCase()}`} onClick={() => setIsMenuOpen(false)} className="text-xl font-bold text-gray-300 hover:text-cyan-400 uppercase tracking-widest">
                 {item}
               </a>
             ))}
          </div>
        )}
      </nav>

      {/* --- HERO SECTION --- */}
      <section className="relative h-screen w-full flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <video autoPlay loop muted playsInline className="w-full h-full object-cover opacity-60 grayscale-[20%]">
            <source src="/videos/reel1.mp4" type="video/mp4" />
          </video>
          <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-black/40 to-black/20" />
        </div>

        <div className="relative z-10 text-center max-w-5xl px-6 mt-20">
          <div className="inline-flex items-center gap-3 px-6 py-2 rounded-full border border-white/10 bg-black/30 backdrop-blur-md mb-8">
            <span className="w-2 h-2 rounded-full bg-cyan-500 shadow-[0_0_10px_#06b6d4] animate-pulse"></span>
            <span className="text-[10px] font-bold tracking-[0.3em] text-cyan-100">NOW OPEN IN JABALPUR</span>
          </div>
          
          <h1 className="text-6xl md:text-9xl font-black tracking-tighter mb-6 leading-[0.9] text-white drop-shadow-2xl">
            GLOSS GODS
          </h1>
          
          <p className="text-lg md:text-2xl text-gray-300 max-w-2xl mx-auto mb-12 font-light leading-relaxed">
            The artisans of automotive excellence. <br/>
            <span className="text-cyan-400 font-medium">PPF • Ceramic • Detailing</span>
          </p>
          
          <div className="flex flex-col md:flex-row gap-6 justify-center">
            <a href="tel:+919243000711" className="bg-cyan-500 text-black px-10 py-4 rounded-sm font-bold text-sm tracking-widest uppercase transition-all duration-300 hover:bg-white hover:scale-105 shadow-[0_0_40px_rgba(6,182,212,0.3)]">
              Book Appointment
            </a>
            <a href="#gallery" className="px-10 py-4 rounded-sm font-bold text-sm tracking-widest uppercase border border-white/20 hover:bg-white hover:text-black transition-all duration-300 backdrop-blur-sm">
              View Gallery
            </a>
          </div>
        </div>

        <div className="absolute bottom-10 animate-bounce text-white/50">
          <ChevronDown size={32} />
        </div>
      </section>

      {/* --- INFINITE REEL SCROLL --- */}
      <section className="py-24 bg-[#020202] border-y border-white/5 overflow-hidden relative">
        <div className="text-center mb-12 px-6">
          <h2 className="text-xs font-bold tracking-[0.4em] text-cyan-500 uppercase">Live from the Garage</h2>
        </div>
        
        <div className="flex w-max animate-scroll">
          <div className="flex gap-8 px-4">
            {[1, 2, 3, 4, 5, 6].map((num) => (
              <div key={`a-${num}`} className="w-[250px] md:w-[350px] h-[450px] md:h-[600px] flex-shrink-0 relative rounded-sm overflow-hidden border border-white/10 group cursor-pointer">
                <video autoPlay loop muted playsInline className="w-full h-full object-cover opacity-60 group-hover:opacity-100 transition-opacity duration-300">
                  <source src={`/videos/reel${num}.mp4`} type="video/mp4" />
                </video>
                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-80" />
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white/10 backdrop-blur-md p-4 rounded-full opacity-0 group-hover:opacity-100 transition-all duration-300">
                   <Play fill="white" className="text-white" />
                </div>
                <div className="absolute bottom-6 left-6">
                  <div className="flex items-center gap-2 text-[10px] font-bold text-white tracking-widest border border-white/20 px-3 py-1 rounded-full backdrop-blur-md">
                    <Instagram size={12} /> @glossgods
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="flex gap-8 px-4">
            {[1, 2, 3, 4, 5, 6].map((num) => (
              <div key={`b-${num}`} className="w-[250px] md:w-[350px] h-[450px] md:h-[600px] flex-shrink-0 relative rounded-sm overflow-hidden border border-white/10 group cursor-pointer">
                <video autoPlay loop muted playsInline className="w-full h-full object-cover opacity-60 group-hover:opacity-100 transition-opacity duration-300">
                  <source src={`/videos/reel${num}.mp4`} type="video/mp4" />
                </video>
                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-80" />
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white/10 backdrop-blur-md p-4 rounded-full opacity-0 group-hover:opacity-100 transition-all duration-300">
                   <Play fill="white" className="text-white" />
                </div>
                <div className="absolute bottom-6 left-6">
                  <div className="flex items-center gap-2 text-[10px] font-bold text-white tracking-widest border border-white/20 px-3 py-1 rounded-full backdrop-blur-md">
                    <Instagram size={12} /> @glossgods
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --- SERVICES --- */}
      <section id="services" className="py-32 px-6 bg-[#050505] relative overflow-hidden">
        <div className="absolute top-1/4 right-0 w-[500px] h-[500px] bg-cyan-500/10 rounded-full blur-[120px] pointer-events-none" />

        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-4 sticky top-32 h-fit">
              <h2 className="text-5xl md:text-7xl font-bold mb-8 leading-none text-white">
                ELITE <br/> <span className="text-transparent bg-clip-text bg-gradient-to-r from-gray-500 to-white">SHIELD.</span>
              </h2>
              <p className="text-gray-400 mb-10 leading-relaxed text-lg">
                We don't just wash cars; we perform surgery on paint. Certified premium compounds, dust-free studios, and obsessive attention to detail.
              </p>
              <div className="space-y-6">
                {['Authorized Applicators', 'Dust-Free Studio', '1-5 Year Warranties'].map((item, i) => (
                  <div key={i} className="flex items-center gap-4 text-gray-300 group">
                    <div className="p-1 rounded-full border border-cyan-500/50 group-hover:bg-cyan-500/20 transition-colors duration-300">
                      <CheckCircle2 size={16} className="text-cyan-400" />
                    </div>
                    <span className="text-sm tracking-wide font-medium">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-8 grid grid-cols-1 gap-6">
              {SERVICES.map((s) => (
                <div key={s.id} className="p-10 rounded-xl bg-[#0a0a0a] border border-white/5 hover:border-cyan-500/50 transition-all duration-300 group relative overflow-hidden hover:-translate-y-1 shadow-lg hover:shadow-cyan-900/20">
                  <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 relative z-10">
                    <div className="flex items-start gap-6">
                      <div className="p-4 bg-white/5 rounded-lg text-cyan-400 group-hover:text-white group-hover:bg-cyan-500 transition-all duration-300 shadow-md">
                        {s.icon}
                      </div>
                      <div>
                        <h3 className="text-2xl font-bold mb-2 group-hover:text-cyan-400 transition-colors duration-300">{s.title}</h3>
                        <p className="text-gray-500 text-sm leading-relaxed max-w-md group-hover:text-gray-300 transition-colors duration-300">{s.desc}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-xs text-gray-500 uppercase tracking-widest mb-1">Starting at</p>
                      <p className="text-xl font-bold text-white group-hover:scale-110 transition-transform origin-right duration-300">{s.price}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* --- GALLERY (FIXED LAYOUT) --- */}
      <section id="gallery" className="py-32 bg-[#020202] relative border-t border-white/5">
        <div className="max-w-[1600px] mx-auto px-6">
          <div className="flex justify-between items-end mb-16">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold mb-2">Selected Works</h2>
              <p className="text-gray-500 text-sm uppercase tracking-widest">Only the finest results</p>
            </div>
            <a href="https://instagram.com/glossgods_detailing" target="_blank" className="hidden md:flex items-center gap-3 text-white hover:text-cyan-400 transition-colors text-xs font-bold uppercase tracking-widest group">
              View Instagram <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </a>
          </div>
          
          {/* UPDATED GRID LAYOUT - NO DISTORTION */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
             {GALLERY_IDS.map((id) => (
               <div key={id} className="w-full aspect-[4/5] bg-[#111] rounded-xl overflow-hidden border border-white/10 relative group hover:border-white/20 transition-all duration-300">
                 <iframe 
                   src={`https://www.instagram.com/p/${id}/embed/`}
                   className="absolute inset-0 w-full h-full object-cover"
                   frameBorder="0"
                   scrolling="no"
                   allowTransparency={true}
                 ></iframe>
                 {/* Overlay to catch clicks and redirect (Optional, remove if you want embed interactions) */}
                 <a 
                   href={`https://www.instagram.com/p/${id}/`}
                   target="_blank"
                   className="absolute inset-0 bg-black/0 hover:bg-black/10 transition-colors z-10"
                 />
               </div>
             ))}
          </div>
        </div>
      </section>

      {/* --- REVIEWS & MAP --- */}
      <section id="location" className="py-32 px-6 bg-[#050505] relative overflow-hidden">
        <div className="absolute bottom-0 left-0 w-full h-[500px] bg-gradient-to-t from-blue-900/10 to-transparent pointer-events-none" />

        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20">
          
          {/* Reviews */}
          <div>
            <h2 className="text-3xl font-bold mb-12">Client Stories</h2>
            <div className="space-y-8">
              {REVIEWS.map((r, i) => (
                <div key={i} className="bg-white/5 p-8 rounded-xl border border-white/5 relative hover:border-white/20 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:bg-white/10">
                  <Quote className="absolute top-6 right-6 text-cyan-500/20 w-10 h-10" />
                  <div className="flex gap-1 mb-4 text-cyan-400">
                    {[...Array(r.rating)].map((_, i) => <Star key={i} size={14} fill="currentColor" />)}
                  </div>
                  <p className="text-gray-300 mb-6 text-lg font-light leading-relaxed">"{r.text}"</p>
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-cyan-900 to-black flex items-center justify-center font-bold text-cyan-500 text-lg border border-white/10">
                      {r.name.charAt(0)}
                    </div>
                    <div>
                      <div className="font-bold text-white">{r.name}</div>
                      <div className="text-xs text-gray-500 uppercase tracking-wide">{r.car}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Location Card */}
          <div className="relative h-full min-h-[500px]">
             <div className="absolute inset-0 rounded-3xl overflow-hidden border border-white/10 group grayscale hover:grayscale-0 transition-all duration-700">
               <iframe 
                 src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3668.558316278148!2d79.91186737596046!3d23.14995541156554!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3981b17c4c535e13%3A0x61304e6522066d12!2sGloss%20Gods%20detailing%20%7C%20ceramic%20coating%20%7C%20Paint%20protection%20film%7C%20Wraps%7C%20car%20detailing%20%7C%20Mods%20%7C%20PPF!5e0!3m2!1sen!2sin!4v1705851000000!5m2!1sen!2sin" 
                 width="100%" 
                 height="100%" 
                 style={{border:0, filter: 'invert(90%) hue-rotate(180deg) contrast(90%)'}} 
                 allowFullScreen 
                 loading="lazy" 
                 className="opacity-60 group-hover:opacity-100 transition-opacity duration-500"
               ></iframe>
             </div>
             
             <div className="absolute bottom-8 left-8 right-8 bg-black/80 backdrop-blur-xl p-8 rounded-2xl border border-white/10 shadow-2xl">
                <div className="flex items-start gap-5">
                  <div className="p-3 bg-cyan-500/10 rounded-lg text-cyan-400">
                    <MapPin size={24} />
                  </div>
                  <div>
                    <h3 className="font-bold text-xl mb-2 text-white">Gloss Gods Detailing</h3>
                    <p className="text-gray-400 text-sm mb-6 leading-relaxed">
                      A46, Main Road, Dhanvantari Nagar, <br/>
                      Jabalpur, Madhya Pradesh 482003
                    </p>
                    <a href="tel:+919243000711" className="w-full block text-center bg-white text-black py-3 rounded-sm font-bold text-sm uppercase tracking-widest hover:bg-cyan-400 hover:scale-105 transition-all duration-300">
                      Call Now
                    </a>
                  </div>
                </div>
             </div>
          </div>

        </div>
      </section>

      {/* --- FOOTER --- */}
      <footer className="py-20 border-t border-white/5 bg-[#010101] relative z-10">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-start gap-10">
          <div>
            <div className="flex items-center gap-2 mb-6">
               <div className="w-8 h-8 bg-cyan-500 rounded-full flex items-center justify-center text-black font-bold text-[10px]">GG</div>
               <h4 className="text-2xl font-bold text-white tracking-widest">GLOSS GODS</h4>
            </div>
            <p className="text-gray-500 text-sm max-w-xs">
              Defining the future of automotive aesthetics with precision, passion, and premium materials.
            </p>
          </div>
          
          <div className="text-right">
            <div className="flex gap-6 justify-end mb-6 text-sm font-bold text-gray-400 uppercase tracking-widest">
               <a href="#" className="hover:text-cyan-400 transition-colors">Instagram</a>
               <a href="#" className="hover:text-cyan-400 transition-colors">Facebook</a>
               <a href="#" className="hover:text-cyan-400 transition-colors">YouTube</a>
            </div>
            <p className="text-gray-700 text-xs">
              © {new Date().getFullYear()} Gloss Gods. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
      
    </div>
  );
}