import React from "react";
import heroImg from "../assets/house.jpg";

function Hero() {
  return (
    <div className="min-h-screen flex items-center relative bg-slate-900 overflow-hidden font-sans">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src={heroImg}
          alt="Modern House"
          className="h-full w-full object-cover opacity-80"
        />
        <div className="absolute inset-0 bg-linear-to-r from-slate-900/60 via-transparent to-transparent" />
      </div>

      <div className="container mx-auto px-6 md:px-8 relative z-10 py-20 md:py-0">
        <div className="max-w-3xl">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md border border-white/20 px-4 py-2 rounded-full mb-6 md:mb-8">
            <span className="flex h-2 w-2 rounded-full bg-blue-500" />
            <span className="text-xs md:text-sm font-bold text-white tracking-wide uppercase">
              Top Rated Real Estate Service
            </span>
          </div>

          <h1 className="text-5xl md:text-8xl font-black text-white leading-[1.1] md:leading-[0.9] tracking-tighter mb-6 md:mb-8 mix-blend-difference font-display">
            BUILDING YOUR <br className="hidden md:block" />
            <span className="text-blue-500">LEGACY.</span>
          </h1>

          <p className="text-lg md:text-2xl text-slate-200 mb-10 md:mb-12 max-w-2xl leading-relaxed font-medium">
            We are a team of experienced professionals passionate about crafting
            high-quality liveable spaces for modern families.
          </p>

          <div className="flex flex-col md:flex-row flex-wrap gap-4 md:gap-6">
            <button className="w-full md:w-auto bg-blue-600 text-white font-bold px-8 py-4 rounded-xl hover:bg-blue-700 shadow-2xl shadow-blue-600/30 transition-all hover:-translate-y-1 active:scale-95 text-lg">
              Get an Inspection
            </button>
            <button className="w-full md:w-auto bg-white/10 backdrop-blur-md text-white font-bold px-8 py-4 rounded-xl border border-white/20 hover:bg-white/20 transition-all active:scale-95 text-lg">
              View Our Services
            </button>
          </div>
        </div>
      </div>

      {/* Decorative Element */}
      <div className="absolute bottom-10 right-10 hidden lg:block text-white/20">
        <div className="text-9xl font-black tracking-tighter mix-blend-overlay">
          EST. 2026
        </div>
      </div>
    </div>
  );
}

export default Hero;
