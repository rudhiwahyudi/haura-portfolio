"use client";

import Image from "next/image";
import { ArrowRight, Sparkles } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-28 pb-20 bg-background">
      <div className="max-w-6xl mx-auto px-6 w-full grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-8 items-center z-10">
        
        {/* Content Column */}
        <div className="md:col-span-7 flex flex-col items-center md:items-start text-center md:text-left space-y-6 animate-fade-in-up">
          
          <div className="inline-flex items-center space-x-2 bg-blue-50 border border-blue-100/50 px-3.5 py-1 rounded-full text-xs font-semibold tracking-wider text-primary uppercase">
            <Sparkles className="w-3.5 h-3.5 text-primary" />
            <span>Mahasiswa Psikologi</span>
          </div>

          <h1 className="font-sans text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-charcoal leading-[1.1]">
            Haura Dzii Fadhlin <span className="block mt-1 text-primary">Effendi</span>
          </h1>

          <p className="text-base sm:text-lg font-normal text-slate-600 max-w-xl leading-relaxed">
            Mahasiswa Universitas Teknologi Yogyakarta dengan peminatan{" "}
            <span className="font-semibold text-charcoal">Psikologi Industri dan Organisasi (PIO)</span>. 
            Tertarik dalam bidang Human Resources, rekrutmen, asesmen psikologi, dan pengembangan potensi SDM.
          </p>

          <div className="flex flex-col sm:flex-row items-center gap-4 pt-4 w-full sm:w-auto">
            <a
              href="#about"
              className="group px-6 py-3 bg-primary text-white rounded-lg font-medium tracking-wide flex items-center justify-center gap-2 hover:bg-primary-dark shadow-sm hover:shadow-md transition-all duration-200 w-full sm:w-auto"
            >
              Tentang Saya
              <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
            </a>
            <a
              href="#contact"
              className="px-6 py-3 bg-white border border-blue-200 text-primary hover:bg-blue-50/50 hover:border-blue-300 rounded-lg font-medium tracking-wide shadow-sm transition-all duration-200 w-full sm:w-auto text-center"
            >
              Hubungi Saya
            </a>
          </div>
        </div>

        {/* Photo Column */}
        <div className="md:col-span-5 flex justify-center items-center animate-fade-in-up [animation-delay:200ms]">
          <div className="relative w-72 h-72 sm:w-80 sm:h-80 md:w-96 md:h-96 bg-white border border-slate-200 rounded-full p-2.5 shadow-sm hover:shadow-md transition-all duration-300">
            {/* The Image Container */}
            <div className="relative w-full h-full rounded-full overflow-hidden bg-slate-50">
              <Image
                src="/Foto_Profile.png"
                alt="Haura Dzii Fadhlin Effendi"
                fill
                priority
                className="object-cover scale-[1.02] hover:scale-105 transition-transform duration-500"
              />
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
