"use client";

import { GraduationCap, Award, BookOpen } from "lucide-react";

export default function Education() {
  return (
    <section id="education" className="py-24 bg-background">
      <div className="max-w-6xl mx-auto px-6">
        
        {/* Section Heading */}
        <div className="text-center space-y-3 mb-16">
          <span className="text-xs font-bold tracking-widest text-primary uppercase block">
            Pendidikan
          </span>
          <h2 className="font-sans text-3xl sm:text-4xl font-bold text-charcoal tracking-tight">
            Latar Belakang Akademis
          </h2>
          <div className="w-12 h-1 bg-primary rounded mx-auto" />
        </div>

        <div className="max-w-3xl mx-auto">
          {/* Main Card */}
          <div className="relative bg-white border border-slate-200 rounded-2xl p-8 md:p-12 shadow-sm hover:shadow-md transition-shadow duration-300 overflow-hidden">
            <div className="flex flex-col md:flex-row justify-between items-start gap-8 z-10 relative">
              
              {/* Institution and Major */}
              <div className="space-y-6 flex-grow">
                <div className="flex items-center gap-4">
                  <div className="bg-blue-50/70 p-3 rounded-xl text-primary">
                    <GraduationCap className="w-8 h-8 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-sans text-xl sm:text-2xl font-bold text-charcoal tracking-tight">
                      Universitas Teknologi Yogyakarta
                    </h3>
                    <p className="text-xs sm:text-sm tracking-wider text-slate-500 uppercase font-semibold mt-1">
                      Sarjana Psikologi (S1)
                    </p>
                  </div>
                </div>

                <div className="space-y-4 pl-0 md:pl-2">
                  <div className="flex items-start gap-3">
                    <BookOpen className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                    <div>
                      <span className="font-semibold text-charcoal block text-sm sm:text-base">Peminatan Utama:</span>
                      <span className="text-slate-600 font-normal text-sm sm:text-base">Psikologi Industri dan Organisasi (PIO)</span>
                    </div>
                  </div>
                  
                  <p className="text-xs sm:text-sm font-normal text-slate-500 leading-relaxed max-w-xl">
                    Mempelajari dasar-dasar perilaku manusia dalam konteks lingkungan kerja, 
                    rekrutmen, pengembangan organisasi, pelatihan kerja, keselamatan kerja, serta dinamika kepemimpinan kelompok.
                  </p>
                </div>
              </div>

              {/* GPA Badge */}
              <div className="w-full md:w-auto flex-shrink-0 bg-slate-50 border border-slate-200 rounded-xl p-6 text-center md:min-w-[180px]">
                <div className="flex justify-center mb-2">
                  <Award className="w-6 h-6 text-primary" />
                </div>
                <span className="text-xs uppercase tracking-wider text-slate-500 font-bold block mb-1">
                  IPK Kumulatif
                </span>
                <span className="font-sans text-4xl font-extrabold text-primary block">
                  3.74
                </span>
                <span className="text-[11px] font-normal text-slate-400 block mt-1">
                  Skala 4.00
                </span>
                <div className="mt-3 inline-block bg-blue-100/70 text-blue-800 text-[11px] font-bold px-3 py-1 rounded-full">
                  Cum Laude
                </div>
              </div>

            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
