"use client";

import { Briefcase, Calendar, CheckCircle2, Award, Zap } from "lucide-react";

export default function Experience() {
  const experiences = [
    {
      category: "Organisasi",
      role: "Koordinator Divisi Sponsorship & Pengurus",
      org: "Himpunan Mahasiswa Psikologi",
      date: "Oktober 2024 – Oktober 2025",
      points: [
        "Menyelenggarakan National Seminar 2025 sebagai Koordinator Divisi Sponsorship.",
        "Mengelola dan mengoordinasikan program Diskusi Cilik.",
        "Menjadi narasumber di SMAN 1 Sedayu mengenai manajemen waktu belajar untuk siswa.",
        "Menjadi moderator pada kegiatan Psychopart Divisi HRD.",
      ],
      skills: ["Sponsorship", "Public Speaking", "Event Management", "Stress Management", "HRD Moderator"],
    },
    {
      category: "Proyek & Kewirausahaan",
      role: "Anggota Tim Proyek PKM-K",
      org: "Program Kreativitas Mahasiswa Kewirausahaan (PKM-K 2026)",
      date: "Februari 2026 – Sekarang",
      points: [
        "Menyusun proposal pendanaan dan berkolaborasi dalam pengembangan ide usaha kreatif.",
        "Mengelola akun media sosial resmi proyek.",
        "Pembuatan konsep konten, produksi konten (pengambilan foto & video), proses editing, hingga publikasi digital.",
        "Mengembangkan kompetensi digital content creation, komunikasi visual, social media management, dan project management sesuai target.",
      ],
      skills: ["Digital Content Creation", "Social Media Management", "Project Management", "Photo & Video Editing"],
    },
    {
      category: "Kepanitiaan",
      role: "Divisi Humas & Sponsorship",
      org: "Kunjungan Industri 2026",
      date: "21 Mei 2026",
      points: [
        "Menjalin komunikasi profesional dengan perusahaan mitra dan pihak eksternal.",
        "Menyusun penawaran dan negosiasi kerja sama dengan sponsor acara.",
        "Meningkatkan kemampuan komunikasi profesional, negosiasi, networking, dan koordinasi lintas tim.",
      ],
      skills: ["External Communication", "Negotiation", "Networking", "Cross-team Coordination"],
    },
    {
      category: "Kepanitiaan",
      role: "Divisi PDD (Publikasi, Dekorasi & Dokumentasi)",
      org: "Psychohearing 2024",
      date: "2024",
      points: [
        "Berperan aktif dalam dokumentasi dan publikasi seluruh rangkaian kegiatan Psychohearing 2024.",
        "Mengambil foto/video dokumentasi dan menyebarkan informasi acara di media sosial.",
      ],
      skills: ["Documentation", "Social Media Broadcasting", "Visual Design"],
    },
  ];

  return (
    <section id="experience" className="py-24 bg-white border-y border-slate-200/60">
      <div className="max-w-6xl mx-auto px-6">
        
        {/* Section Heading */}
        <div className="text-center space-y-3 mb-20">
          <span className="text-xs font-bold tracking-widest text-primary uppercase block">
            Pengalaman
          </span>
          <h2 className="font-sans text-3xl sm:text-4xl font-bold text-charcoal tracking-tight">
            Rekam Jejak Profesional & Organisasi
          </h2>
          <div className="w-12 h-1 bg-primary mx-auto rounded" />
        </div>

        {/* Timeline */}
        <div className="relative max-w-4xl mx-auto pl-4 sm:pl-8">
          
          {/* Vertical line helper */}
          <div className="absolute left-[18px] sm:left-[37px] top-2 bottom-2 w-[2px] bg-slate-200" />

          <div className="space-y-16">
            {experiences.map((exp, index) => (
              <div key={index} className="relative grid grid-cols-1 md:grid-cols-12 gap-4 sm:gap-8 group">
                
                {/* Timeline Bullet */}
                <div className="absolute left-0 sm:left-[16px] top-1.5 z-10 flex items-center justify-center bg-primary border-4 border-white text-white w-9 h-9 sm:w-11 sm:h-11 rounded-full shadow-sm">
                  <Briefcase className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
                </div>

                {/* Date & Category (Left Column on Desktop) */}
                <div className="pl-12 sm:pl-16 md:pl-0 md:col-span-3 md:text-right pt-2 md:pr-8">
                  <span className="inline-block bg-slate-100 text-slate-700 text-xs font-semibold px-2.5 py-1 rounded-md uppercase tracking-wider mb-2">
                    {exp.category}
                  </span>
                  <div className="flex items-center md:justify-end gap-1.5 text-slate-500 text-sm font-normal mt-1">
                    <Calendar className="w-3.5 h-3.5 text-slate-400" />
                    <span>{exp.date}</span>
                  </div>
                </div>

                {/* Detail Card (Right Column on Desktop) */}
                <div className="pl-12 sm:pl-16 md:pl-0 md:col-span-9">
                  <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 hover:shadow-md transition-all duration-200 shadow-sm">
                    
                    <h3 className="font-sans text-lg sm:text-xl font-bold text-charcoal tracking-tight">
                      {exp.role}
                    </h3>
                    <p className="text-primary font-semibold text-sm mt-1 mb-4">
                      {exp.org}
                    </p>

                    {/* Points list */}
                    <ul className="space-y-2.5 mb-6">
                      {exp.points.map((pt, pIndex) => (
                        <li key={pIndex} className="flex items-start gap-2.5 text-slate-600 font-normal text-xs sm:text-sm leading-relaxed">
                          <CheckCircle2 className="w-4 h-4 text-blue-500 flex-shrink-0 mt-0.5" />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>

                    {/* Developed Skills tags */}
                    <div className="flex flex-wrap gap-2 pt-4 border-t border-slate-100">
                      <div className="flex items-center gap-1.5 text-[10px] font-bold text-primary uppercase tracking-wider mr-1">
                        <Zap className="w-3.5 h-3.5" />
                        <span>Kompetensi:</span>
                      </div>
                      {exp.skills.map((skill, sIndex) => (
                        <span
                          key={sIndex}
                          className="bg-blue-50 text-primary font-semibold text-[11px] px-3 py-1 rounded-full border border-blue-100/50 hover:bg-blue-100/60 transition-colors"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>

                  </div>
                </div>

              </div>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
}
