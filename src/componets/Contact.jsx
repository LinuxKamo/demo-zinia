import React from "react";

function Contact() {
  return (
    <section className="py-16 md:py-24 bg-slate-50/50" id="contact">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Left Column: Contact Hub */}
          <div className="lg:col-span-4 flex flex-col justify-between gap-12 items-start text-left lg:text-left">
            <div>
              <h2 className="text-4xl md:text-5xl font-black text-slate-900 mb-6 font-display leading-tight">
                Let's{" "}
                <span className="text-blue-600 underline decoration-blue-600/30">
                  Connect
                </span>
                .
              </h2>
              <p className="text-lg md:text-xl text-slate-600 mb-8 md:mb-12 font-medium leading-relaxed">
                Whether you're buying, selling, or maintaining, we provide the
                clarity you need.
              </p>

              {/* Contact Info blocks */}
              <div className="space-y-6 md:space-y-8 mb-8 lg:mb-16">
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-blue-600/10 rounded-xl shrink-0">
                    <svg
                      className="w-6 h-6 text-blue-600"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                      />
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                      />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-900 mb-1 tracking-wide uppercase text-[10px] md:text-xs">
                      Serving Professionals in
                    </h3>
                    <p className="text-slate-600 font-medium leading-relaxed text-sm md:text-base">
                      Northcliff, Sandton,
                      <br />
                      Randburg & Rosebank
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="p-3 bg-blue-600/10 rounded-xl shrink-0">
                    <svg
                      className="w-6 h-6 text-blue-600"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                      />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-900 mb-1 tracking-wide uppercase text-[10px] md:text-xs">
                      E-mail Us
                    </h3>
                    <p className="text-slate-600 font-medium text-sm md:text-base">hi@rspis.co.za</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Socials Section */}
            <div className="pt-8 border-t border-slate-200 w-full">
              <h3 className="font-bold text-slate-900 mb-4 tracking-wide uppercase text-[10px] md:text-xs">
                Follow Our Updates
              </h3>
              <div className="flex gap-4">
                {/* LinkedIn */}
                <a
                  href="#"
                  className="p-3 bg-white border border-slate-200 rounded-xl text-slate-600 hover:text-blue-600 hover:border-blue-600 transition-all hover:-translate-y-1 shadow-sm"
                >
                  <svg
                    className="w-6 h-6"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                  </svg>
                </a>
                {/* Instagram */}
                <a
                  href="#"
                  className="p-3 bg-white border border-slate-200 rounded-xl text-slate-600 hover:text-pink-600 hover:border-pink-600 transition-all hover:-translate-y-1 shadow-sm"
                >
                  <svg
                    className="w-6 h-6"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                  </svg>
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Form Hub */}
          <div className="lg:col-span-8">
            <form className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-5 bg-white p-6 md:p-14 rounded-3xl md:rounded-[3rem] border border-slate-100 shadow-2xl shadow-slate-200/60 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-blue-600/5 rounded-full -translate-y-1/2 translate-x-1/2" />

              {/* Form elements (similar to before but more polished) */}
              <div className="flex flex-col gap-1.5">
                <label className="text-xs md:text-sm font-bold text-slate-800 ml-1">
                  Name & Surname <span className="text-blue-600">*</span>
                </label>
                <input
                  type="text"
                  required
                  className="px-5 py-4 rounded-xl md:rounded-2xl border border-slate-200 focus:outline-none focus:ring-4 focus:ring-blue-600/5 focus:border-blue-600 bg-slate-50/50 transition-all font-medium text-sm md:text-base outline-none"
                  placeholder="E.g. John Doe"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-xs md:text-sm font-bold text-slate-800 ml-1">
                  E-mail <span className="text-blue-600">*</span>
                </label>
                <input
                  type="email"
                  required
                  className="px-5 py-4 rounded-xl md:rounded-2xl border border-slate-200 focus:outline-none focus:ring-4 focus:ring-blue-600/5 focus:border-blue-600 bg-slate-50/50 transition-all font-medium text-sm md:text-base outline-none"
                  placeholder="john@example.com"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-xs md:text-sm font-bold text-slate-800 ml-1">
                  Phone <span className="text-blue-600">*</span>
                </label>
                <input
                  type="tel"
                  required
                  className="px-5 py-4 rounded-xl md:rounded-2xl border border-slate-200 focus:outline-none focus:ring-4 focus:ring-blue-600/5 focus:border-blue-600 bg-slate-50/50 transition-all font-medium text-sm md:text-base outline-none"
                  placeholder="+27 00 000 0000"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-xs md:text-sm font-bold text-slate-800 ml-1">
                  Suburb <span className="text-blue-600">*</span>
                </label>
                <input
                  type="text"
                  required
                  className="px-5 py-4 rounded-xl md:rounded-2xl border border-slate-200 focus:outline-none focus:ring-4 focus:ring-blue-600/5 focus:border-blue-600 bg-slate-50/50 transition-all font-medium text-sm md:text-base outline-none"
                  placeholder="E.g. Sandton"
                />
              </div>

              <div className="flex flex-col gap-1.5 sm:col-span-2">
                <label className="text-xs md:text-sm font-bold text-slate-800 ml-1">
                  Address to be inspected?{" "}
                  <span className="text-blue-600">*</span>
                </label>
                <input
                  type="text"
                  required
                  className="px-5 py-4 rounded-xl md:rounded-2xl border border-slate-200 focus:outline-none focus:ring-4 focus:ring-blue-600/5 focus:border-blue-600 bg-slate-50/50 transition-all font-medium text-sm md:text-base outline-none"
                  placeholder="Full residential or commercial address"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-xs md:text-sm font-bold text-slate-800 ml-1">
                  Structure type? <span className="text-blue-600">*</span>
                </label>
                <select
                  required
                  className="px-5 py-4 rounded-xl md:rounded-2xl border border-slate-200 focus:outline-none focus:ring-4 focus:ring-blue-600/5 focus:border-blue-600 bg-slate-50/50 transition-all font-medium text-sm md:text-base appearance-none outline-none"
                >
                  <option value="">Select...</option>
                  <option value="house">House</option>
                  <option value="apartment">Apartment</option>
                  <option value="commercial">Commercial</option>
                </select>
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-xs md:text-sm font-bold text-slate-800 ml-1">
                  Area under roof (m²) <span className="text-blue-600">*</span>
                </label>
                <input
                  type="number"
                  required
                  className="px-5 py-4 rounded-xl md:rounded-2xl border border-slate-200 focus:outline-none focus:ring-4 focus:ring-blue-600/5 focus:border-blue-600 bg-slate-50/50 transition-all font-medium text-sm md:text-base outline-none"
                  placeholder="E.g. 250"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-xs md:text-sm font-bold text-slate-800 ml-1">
                  Type of inspection? <span className="text-blue-600">*</span>
                </label>
                <select
                  required
                  className="px-5 py-4 rounded-xl md:rounded-2xl border border-slate-200 focus:outline-none focus:ring-4 focus:ring-blue-600/5 focus:border-blue-600 bg-slate-50/50 transition-all font-medium text-sm md:text-base appearance-none outline-none"
                >
                  <option value="">Select type...</option>
                  <option value="pre-purchase">Pre-purchase</option>
                  <option value="pre-listing">Pre-listing</option>
                  <option value="snagging">Snagging</option>
                  <option value="maintenance">Maintenance</option>
                </select>
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-xs md:text-sm font-bold text-slate-800 ml-1">
                  Source (Referral, etc.)
                </label>
                <input
                  type="text"
                  className="px-5 py-4 rounded-xl md:rounded-2xl border border-slate-200 focus:outline-none focus:ring-4 focus:ring-blue-600/5 focus:border-blue-600 bg-slate-50/50 transition-all font-medium text-sm md:text-base outline-none"
                  placeholder="How did you find us?"
                />
              </div>

              <div className="sm:col-span-2 pt-4">
                <button
                  type="submit"
                  className="w-full bg-blue-600 text-white font-black py-4 md:py-6 rounded-2xl md:rounded-3xl hover:bg-blue-700 shadow-2xl shadow-blue-600/40 transition-all hover:-translate-y-1 active:scale-[0.98] text-lg md:text-xl uppercase tracking-widest"
                >
                  Secure Your Inspection
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;
