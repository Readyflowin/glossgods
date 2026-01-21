"use client";

import React from 'react';
import { 
  Shield, Star, Zap, MapPin, Phone, Instagram, 
  CheckCircle2, ArrowRight, Quote, Menu, X 
} from 'lucide-react';

/* --- DATA CONFIG --- */
const REVIEWS = [
  {
    name: "Rupesh Rajak",
    car: "Mahindra Scorpio N",
    text: "I recently had my car serviced at GLOSS GODS. Thoroughly impressed! Their attention to detail is exceptional. The finishing is better than showroom delivery.",
    rating: 5
  },
  {
    name: "Amit Verma",
    car: "BMW 3 Series",
    text: "Restored the shine on my 5-year-old car. The ceramic coating creates a mirror finish. Best detailer in Jabalpur for luxury vehicles.",
    rating: 5
  },
  {
    name: "Vikram Singh",
    car: "Tata Safari",
    text: "Professional behavior. They explained the difference between TPU and TPH films honestly. No fake promises, just solid work.",
    rating: 5
  }
];

const SERVICES = [
  {
    id: "ppf",
    title: "Paint Protection Film",
    price: "Premium TPU",
    desc: "Self-healing thermoplastic urethane film applied to painted surfaces. Protects against stone chips, bug splatters, and minor abrasions.",
    icon: <Shield className="w-10 h-10 text-cyan-400" />
  },
  {
    id: "ceramic",
    title: "Ceramic Coating",
    price: "Crystal Shield",
    desc: "A chemical polymer solution that bonds to the paint, creating a hydrophobic layer of protection and extreme gloss.",
    icon: <Zap className="w-10 h-10 text-cyan-400" />
  },
  {
    id: "wraps",
    title: "Custom Wraps",
    price: "Avery / 3M",
    desc: "Complete color change or custom livery design using premium vinyls. Transform the look of your car completely.",
    icon: <Star className="w-10 h-10 text-cyan-400" />
  }
];

// The specific Instagram Image IDs you provided
const GALLERY_IDS = [
  "DS7_657krlo", // Main Feature
  "DSCKTskCqpa",
  "DRzcXNoiiy_",
  "DPjH3njDwcZ",
  "DOibFZRirUl"
];

export default function GlossGods() {
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);

  return (
    <div className="bg-[#050505] text-white font-sans selection:bg-cyan-500 selection:text-black overflow-x-hidden">
      
      {/* --- NAVIGATION --- */}
      <nav className="fixed top-0 w-full z-50 bg-[#050505]/80 backdrop-blur-md border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-cyan-500 to-blue-600 flex items-center justify-center font-bold text-black text-xs">
              GG
            </div>
            <span className="text-xl font-bold tracking-wider">GLOSS GODS</span>
          </div>

          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-300">
            <a href="#services" className="hover:text-cyan-400 transition-colors">Services</a>
            <a href="#gallery" className="hover:text-cyan-400 transition-colors">Gallery</a>
            <a href="#location" className="hover:text-cyan-400 transition-colors">Location</a>
            <button className="bg-cyan-500 hover:bg-cyan-400 text-black px-6 py-2 rounded-full font-bold transition-all">
              Book Slot
            </button>
          </div>

          <button className="md:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </nav>

      {/* --- HERO SECTION --- */}
      <section className="relative h-screen w-full flex items-center justify-center overflow-hidden">
        {/* Background Video Layer - Assumes you still have reel1.mp4 downloaded for the hero BG */}
        <div className="absolute inset-0 z-0">
          <video 
            autoPlay 
            loop 
            muted 
            playsInline 
            className="w-full h-full object-cover opacity-50 grayscale contrast-125"
          >
            <source src="/videos/reel1.mp4" type="video/mp4" />
          </video>
          <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/60 to-transparent" />
        </div>

        {/* Content */}
        <div className="relative z-10 text-center max-w-4xl px-6 mt-20 animate-fade-in-up">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 backdrop-blur-md mb-8">
            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
            <span className="text-xs font-bold tracking-[0.2em] text-gray-300">OPEN NOW IN JABALPUR</span>
          </div>
          
          <h1 className="text-6xl md:text-8xl font-black tracking-tighter mb-6 leading-[0.9]">
            GLOSS <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-600">GODS</span>
          </h1>
          
          <p className="text-xl md:text-2xl text-gray-300 max-w-2xl mx-auto mb-10 font-light drop-shadow-lg">
            The artisans of automotive excellence. <br/>
            <span className="text-cyan-400 font-medium">PPF • Ceramic • Detailing</span>
          </p>
          
          <div className="flex flex-col md:flex-row gap-4 justify-center">
            <a href="tel:+919243000711" className="bg-cyan-500 hover:bg-cyan-400 text-black px-8 py-4 rounded-full font-bold text-lg transition-all transform hover:scale-105 flex items-center justify-center gap-2">
              <Phone size={20} /> Book Appointment
            </a>
            <a href="#gallery" className="bg-white/10 hover:bg-white/20 backdrop-blur-md text-white px-8 py-4 rounded-full font-bold text-lg transition-all flex items-center justify-center gap-2 border border-white/10">
              <Instagram size={20} /> View Gallery
            </a>
          </div>
        </div>
      </section>

      {/* --- INFINITE REEL SCROLL (Auto Slider) --- */}
      <section className="py-20 bg-[#020202] border-y border-white/5 overflow-hidden">
        <div className="text-center mb-10 px-6">
          <h2 className="text-sm font-bold tracking-[0.3em] text-cyan-500 uppercase">Live from the Garage</h2>
        </div>
        
        {/* Marquee Container */}
        <div className="relative w-full flex overflow-hidden group">
          {/* NOTE: "animate-marquee" class comes from tailwind.config.ts 
            It automatically slides left forever.
          */}
          <div className="flex animate-marquee gap-4 md:gap-6 whitespace-nowrap hover:[animation-play-state:paused] px-6">
            {/* Duplicated list for seamless loop - Assumes reels 1-6 exist in /public/videos */}
            {[1, 2, 3, 4, 5, 6, 1, 2, 3, 4, 5, 6].map((num, i) => (
              <div 
                key={i} 
                className="w-[200px] md:w-[280px] h-[350px] md:h-[500px] flex-shrink-0 relative rounded-2xl overflow-hidden border border-white/10 bg-[#111]"
              >
                <video 
                  autoPlay 
                  loop 
                  muted 
                  playsInline 
                  className="w-full h-full object-cover"
                >
                  <source src={`/videos/reel${num}.mp4`} type="video/mp4" />
                </video>
                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/80" />
                <div className="absolute bottom-4 left-4 right-4">
                  <div className="flex items-center gap-2 text-xs font-bold text-white/80">
                    <Instagram size={14} /> @glossgods
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --- SERVICES --- */}
      <section id="services" className="py-24 px-6 bg-[#050505]">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-1">
              <h2 className="text-4xl md:text-5xl font-bold mb-6">
                WORLD CLASS <br/> 
                <span className="text-gray-500">PROTECTION.</span>
              </h2>
              <p className="text-gray-400 mb-8 leading-relaxed">
                We use only certified premium compounds. Whether it is healing your paint from stone chips or giving it a wet-look shine, we are the experts.
              </p>
              <div className="space-y-4">
                <div className="flex items-center gap-3 text-gray-300">
                  <CheckCircle2 className="text-cyan-500" /> Authorized Applicators
                </div>
                <div className="flex items-center gap-3 text-gray-300">
                  <CheckCircle2 className="text-cyan-500" /> Dust-Free Studio
                </div>
                <div className="flex items-center gap-3 text-gray-300">
                  <CheckCircle2 className="text-cyan-500" /> 1-5 Year Warranties
                </div>
              </div>
            </div>

            <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-4">
              {SERVICES.map((s) => (
                <div key={s.id} className="p-8 rounded-3xl bg-[#0a0a0a] border border-white/5 hover:border-cyan-500/30 transition-all group">
                  <div className="mb-6 opacity-80 group-hover:opacity-100 group-hover:scale-110 transition-all duration-300">
                    {s.icon}
                  </div>
                  <h3 className="text-2xl font-bold mb-2">{s.title}</h3>
                  <p className="text-sm font-bold text-cyan-400 mb-4">{s.price}</p>
                  <p className="text-gray-500 text-sm leading-relaxed">{s.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* --- IMAGE GALLERY (RENDERED FROM INSTAGRAM) --- */}
      <section id="gallery" className="py-24 bg-[#020202]">
        <div className="max-w-7xl mx-auto px-6 mb-12 flex justify-between items-end">
          <div>
            <h2 className="text-4xl font-bold">Recent Projects</h2>
            <p className="text-gray-500 mt-2">Check our latest delivery standards</p>
          </div>
          <a href="https://instagram.com/glossgods_detailing" target="_blank" className="text-cyan-400 hover:text-white transition-colors flex items-center gap-2 text-sm font-bold">
            View All on Instagram <ArrowRight size={16} />
          </a>
        </div>
        
        {/* Using Instagram Embed IFRAMES 
          This allows rendering directly from the URLs without downloading.
        */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 px-2 md:px-6">
           {GALLERY_IDS.map((id, index) => (
             <div key={id} className="w-full bg-[#111] rounded-xl overflow-hidden border border-white/10 h-[500px]">
               <iframe 
                 src={`https://www.instagram.com/p/${id}/embed/`}
                 className="w-full h-full object-cover"
                 frameBorder="0"
                 scrolling="no"
                 allowTransparency={true}
               ></iframe>
             </div>
           ))}
        </div>
      </section>

      {/* --- REVIEWS & MAP --- */}
      <section id="location" className="py-24 px-6 bg-[#050505] border-t border-white/5">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16">
          
          {/* Reviews Column */}
          <div>
            <h2 className="text-3xl font-bold mb-10">Trusted by Jabalpur's Enthusiasts</h2>
            <div className="space-y-6">
              {REVIEWS.map((r, i) => (
                <div key={i} className="bg-[#0a0a0a] p-6 rounded-2xl border border-white/5 relative hover:border-white/10 transition-colors">
                  <Quote className="absolute top-6 right-6 text-white/5 w-8 h-8" />
                  <div className="flex gap-1 mb-4 text-cyan-500">
                    {[...Array(r.rating)].map((_, i) => <Star key={i} size={14} fill="currentColor" />)}
                  </div>
                  <p className="text-gray-300 mb-6 italic text-lg font-light">"{r.text}"</p>
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-gray-700 to-gray-900 flex items-center justify-center font-bold text-gray-500 text-sm">
                      {r.name.charAt(0)}
                    </div>
                    <div>
                      <div className="font-bold text-sm text-white">{r.name}</div>
                      <div className="text-xs text-gray-500">{r.car}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Location Column */}
          <div className="h-full min-h-[400px] rounded-3xl overflow-hidden relative border border-white/10 group">
             {/* Map Iframe */}
             <iframe 
               src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3668.558316278148!2d79.91186737596046!3d23.14995541156554!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3981b17c4c535e13%3A0x61304e6522066d12!2sGloss%20Gods%20detailing%20%7C%20ceramic%20coating%20%7C%20Paint%20protection%20film%7C%20Wraps%7C%20car%20detailing%20%7C%20Mods%20%7C%20PPF!5e0!3m2!1sen!2sin!4v1705851000000!5m2!1sen!2sin" 
               width="100%" 
               height="100%" 
               style={{border:0, filter: 'grayscale(100%) invert(92%) contrast(83%)'}} 
               allowFullScreen 
               loading="lazy" 
               className="absolute inset-0 opacity-80 group-hover:opacity-100 transition-opacity duration-500"
             ></iframe>
             
             <div className="absolute bottom-6 left-6 right-6 bg-[#050505]/95 backdrop-blur-xl p-6 rounded-2xl border border-white/10 shadow-2xl">
                <div className="flex items-start gap-4">
                  <MapPin className="text-cyan-400 mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="font-bold text-lg mb-1">Gloss Gods Detailing</h3>
                    <p className="text-gray-400 text-sm mb-4">
                      A46, Main Road, Dhanvantari Nagar, <br/>
                      Jabalpur, Madhya Pradesh 482003
                    </p>
                    <a href="tel:+919243000711" className="inline-flex items-center gap-2 text-cyan-400 font-bold text-sm hover:underline">
                      <Phone size={14} /> +91 92430 00711
                    </a>
                  </div>
                </div>
             </div>
          </div>

        </div>
      </section>

      {/* --- FOOTER --- */}
      <footer className="py-12 border-t border-white/5 bg-[#020202] text-center md:text-left">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
          <div>
            <h4 className="text-xl font-bold mb-1 text-white">GLOSS GODS</h4>
            <p className="text-gray-600 text-sm">Automotive Aesthetics Studio</p>
          </div>
          
          <p className="text-gray-800 text-sm">
            © {new Date().getFullYear()} Gloss Gods. All rights reserved.
          </p>
        </div>
      </footer>
      
    </div>
  );
}