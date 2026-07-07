"use client";

import { Award, Briefcase, GraduationCap, Users } from "lucide-react";

export default function AboutMe() {
  const pillars = [
    {
      icon: <Briefcase className="w-6 h-6 text-primary" />,
      title: "Human Resources",
      desc: "Ketertarikan besar pada pengelolaan SDM, rekrutmen, dan asesmen psikologi.",
    },
    {
      icon: <GraduationCap className="w-6 h-6 text-accent" />,
      title: "Aspek PIO",
      desc: "Fokus studi mendalam pada Psikologi Industri & Organisasi untuk performa kerja.",
    },
    {
      icon: <Users className="w-6 h-6 text-primary" />,
      title: "Kerjasama Tim",
      desc: "Pengalaman kepanitiaan dan organisasi melatih komunikasi & kolaborasi.",
    },
    {
      icon: <Award className="w-6 h-6 text-accent" />,
      title: "Management Proyek",
      desc: "Aktif mengelola program, proposal, hingga konten digital melalui PKM-K.",
    },
  ];

  return (
    <section id="about" className="py-24 bg-white border-y border-slate-200/60">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Heading and Story */}
          <div className="lg:col-span-6 space-y-6">
            <div className="space-y-2">
              <span className="text-xs font-bold tracking-widest text-primary uppercase block">
                Tentang Saya
              </span>
              <h2 className="font-sans text-3xl sm:text-4xl font-bold text-charcoal tracking-tight">
                Membangun Jembatan Antara Potensi Manusia & Organisasi
              </h2>
            </div>
            
            <div className="w-12 h-1 bg-primary rounded" />

            <div className="space-y-4 text-slate-600 font-normal leading-relaxed text-sm sm:text-base">
              <p>
                Halo! Saya merupakan mahasiswa Program Studi Psikologi Universitas Teknologi Yogyakarta 
                dengan peminatan <span className="font-semibold text-charcoal">Psikologi Industri dan Organisasi</span>. 
                Saya memiliki ketertarikan mendalam pada bidang <span className="font-semibold text-[#0F172A]">Human Resources</span>, 
                khususnya terkait proses rekrutmen, pengembangan karyawan, asesmen psikologi, pelatihan, serta pengelolaan sumber daya manusia.
              </p>
              <p>
                Selama perkuliahan saya aktif mengikuti organisasi, kepanitiaan, serta berbagai kegiatan yang mengembangkan 
                kemampuan komunikasi, kepemimpinan, kerja sama tim, <em>public speaking</em>, dan <em>problem solving</em>. 
                Saat ini saya juga mengikuti Program Kreativitas Mahasiswa Kewirausahaan (PKM-K) yang memberikan pengalaman 
                dalam bekerja secara kolaboratif, menyusun perencanaan bisnis, serta mengelola proyek.
              </p>
              <p className="font-semibold text-primary-dark">
                Saya memiliki motivasi tinggi untuk terus belajar, beradaptasi, dan mengembangkan kompetensi diri secara profesional.
              </p>
            </div>
          </div>

          {/* Right Column: Key Focus Pillars */}
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4 lg:pt-0">
            {pillars.map((pillar, i) => (
              <div
                key={i}
                className="bg-white border border-slate-200 p-6 rounded-2xl space-y-4 hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 shadow-sm"
              >
                <div className="bg-blue-50/70 text-primary p-2.5 rounded-xl w-fit">
                  {pillar.icon}
                </div>
                <h3 className="font-sans text-base sm:text-lg font-bold text-charcoal tracking-tight">
                  {pillar.title}
                </h3>
                <p className="text-xs sm:text-sm font-normal text-slate-500 leading-relaxed">
                  {pillar.desc}
                </p>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
