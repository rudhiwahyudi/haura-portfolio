"use client";

import { useState } from "react";
import { 
  Users, MessageSquare, Clock, Shield, Search, Brain, 
  Settings, UserCheck, HeartHandshake, Briefcase,
  FileText, LayoutTemplate, MonitorDot, Database, Share2, Film
} from "lucide-react";

export default function Skills() {
  const [activeTab, setActiveTab] = useState("soft");

  const softSkills = [
    { name: "Leadership", icon: <Shield className="w-5 h-5" />, desc: "Teruji sebagai Koordinator Sponsorship Seminar Nasional & koordinator program." },
    { name: "Public Speaking", icon: <MessageSquare className="w-5 h-5" />, desc: "Narasumber stress management di sekolah & moderator di event divisi HRD." },
    { name: "Time Management", icon: <Clock className="w-5 h-5" />, desc: "Menyeimbangkan akademik (IPK 3.74), kepengurusan organisasi, & PKM-K." },
    { name: "Communication", icon: <Users className="w-5 h-5" />, desc: "Komunikasi profesional dengan perusahaan sponsor & koordinasi lintas tim humas." },
    { name: "Problem Solving", icon: <Brain className="w-5 h-5" />, desc: "Menganalisis kebutuhan tim & merancang strategi rekrutmen/sponsorship." },
    { name: "Critical Thinking", icon: <Search className="w-5 h-5" />, desc: "Menganalisis dinamika kelompok & menyusun proposal ilmiah kewirausahaan." },
    { name: "Project Management", icon: <Briefcase className="w-5 h-5" />, desc: "Mengelola proyek PKM-K, konsep konten, & time schedule tim." },
    { name: "Teamwork", icon: <HeartHandshake className="w-5 h-5" />, desc: "Bekerja secara kolaboratif lintas divisi dalam kepanitiaan kunjungan industri." },
    { name: "Adaptability", icon: <UserCheck className="w-5 h-5" />, desc: "Fleksibel mengemban berbagai peran baik teknis (PDD) maupun negosiasi (sponsorship)." },
  ];

  const technicalTools = [
    { name: "Microsoft Office", icon: <FileText className="w-5 h-5" />, desc: "Penyusunan laporan akademis, proposal PKM-K, & rekap data sponsorship." },
    { name: "Canva", icon: <LayoutTemplate className="w-5 h-5" />, desc: "Pembuatan konsep visual promosi seminar, feed media sosial, & slide presentasi." },
    { name: "Google Workspace", icon: <MonitorDot className="w-5 h-5" />, desc: "Kolaborasi berkas online, Google Drive, Google Sheets, & formulir survey." },
    { name: "RapidMiner", icon: <Database className="w-5 h-5" />, desc: "Pengolahan data statistik kuantitatif & analisis data penelitian psikologi." },
    { name: "Social Media Management", icon: <Share2 className="w-5 h-5" />, desc: "Manajemen akun resmi, riset konten tren, scheduling, & interaksi audiens." },
    { name: "Photo & Video Editing", icon: <Film className="w-5 h-5" />, desc: "Pengambilan rekaman (content production) & editing video capcut/premiere untuk PKM-K." },
  ];

  return (
    <section id="skills" className="py-24 bg-background">
      <div className="max-w-6xl mx-auto px-6">
        
        {/* Section Heading */}
        <div className="text-center space-y-3 mb-16">
          <span className="text-xs font-bold tracking-widest text-primary uppercase block">
            Keahlian
          </span>
          <h2 className="font-sans text-3xl sm:text-4xl font-bold text-charcoal tracking-tight">
            Kompetensi & Tools Profesional
          </h2>
          <div className="w-12 h-1 bg-primary mx-auto rounded" />
        </div>

        {/* Tab Selector */}
        <div className="flex justify-center mb-12">
          <div className="bg-slate-100 border border-slate-200/60 p-1 rounded-lg flex gap-1">
            <button
              onClick={() => setActiveTab("soft")}
              className={`px-5 py-2 rounded-md text-xs font-bold uppercase tracking-wider transition-all duration-200 ${
                activeTab === "soft"
                  ? "bg-primary text-white shadow-sm"
                  : "text-slate-500 hover:text-charcoal"
              }`}
            >
              Soft Skills
            </button>
            <button
              onClick={() => setActiveTab("technical")}
              className={`px-5 py-2 rounded-md text-xs font-bold uppercase tracking-wider transition-all duration-200 ${
                activeTab === "technical"
                  ? "bg-primary text-white shadow-sm"
                  : "text-slate-500 hover:text-charcoal"
              }`}
            >
              Technical Tools
            </button>
          </div>
        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto min-h-[350px]">
          {activeTab === "soft"
            ? softSkills.map((skill, index) => (
                <div
                  key={index}
                  className="bg-white border border-slate-200 p-6 rounded-2xl flex items-start gap-4 hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 shadow-sm animate-fade-in-up"
                  style={{ animationDelay: `${index * 50}ms` }}
                >
                  <div className="bg-blue-50/70 text-primary p-2.5 rounded-xl flex-shrink-0">
                    {skill.icon}
                  </div>
                  <div>
                    <h3 className="font-sans font-bold text-charcoal text-sm sm:text-base">
                      {skill.name}
                    </h3>
                    <p className="text-xs sm:text-sm font-normal text-slate-500 leading-relaxed mt-1.5">
                      {skill.desc}
                    </p>
                  </div>
                </div>
              ))
            : technicalTools.map((tool, index) => (
                <div
                  key={index}
                  className="bg-white border border-slate-200 p-6 rounded-2xl flex items-start gap-4 hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 shadow-sm animate-fade-in-up"
                  style={{ animationDelay: `${index * 50}ms` }}
                >
                  <div className="bg-blue-50/70 text-primary p-2.5 rounded-xl flex-shrink-0">
                    {tool.icon}
                  </div>
                  <div>
                    <h3 className="font-sans font-bold text-charcoal text-sm sm:text-base">
                      {tool.name}
                    </h3>
                    <p className="text-xs sm:text-sm font-normal text-slate-500 leading-relaxed mt-1.5">
                      {tool.desc}
                    </p>
                  </div>
                </div>
              ))}
        </div>

      </div>
    </section>
  );
}
