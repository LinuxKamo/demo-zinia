import React from "react";

function Navbar() {
  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-white/70 backdrop-blur-xl border-b border-white/20">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-8 py-5">
        <h1 className="text-2xl font-extrabold tracking-tight text-slate-900 cursor-pointer uppercase">
          RS<span className="text-blue-600"> PROPERTY.</span>
        </h1>

        <ul className="hidden md:flex gap-10 font-semibold text-slate-600 overflow-x-auto whitespace-nowrap scrollbar-hide">
          <li>
            <a href="#" className="cursor-pointer hover:text-blue-600 transition-colors">Home</a>
          </li>
          <li>
            <a href="#about" className="cursor-pointer hover:text-blue-600 transition-colors">About</a>
          </li>
          <li>
            <a href="#services" className="cursor-pointer hover:text-blue-600 transition-colors">Services</a>
          </li>
          <li>
            <a href="#contact" className="cursor-pointer hover:text-blue-600 transition-colors">Contact</a>
          </li>
        </ul>

        <div className="flex items-center gap-4">
          <a href="#contact" className="bg-blue-600 text-white font-bold px-6 py-2.5 rounded-full hover:bg-blue-700 shadow-lg shadow-blue-600/20 transition-all active:scale-95">
            Get Started
          </a>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
