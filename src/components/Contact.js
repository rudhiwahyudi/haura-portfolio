"use client";

import { useState } from "react";
import { Mail, Linkedin, Phone, Instagram, Copy, Check, ExternalLink } from "lucide-react";

export default function Contact() {
  const [copiedText, setCopiedText] = useState("");

  const handleCopy = (text, label) => {
    navigator.clipboard.writeText(text);
    setCopiedText(label);
    setTimeout(() => setCopiedText(""), 2000);
  };

  const contacts = [
    {
      label: "Email",
      value: "hauradziifadhlin2024@gmail.com",
      href: "mailto:hauradziifadhlin2024@gmail.com",
      icon: <Mail className="w-5 h-5 text-primary" />,
      actionText: "Kirim Email",
      copyValue: "hauradziifadhlin2024@gmail.com",
    },
    {
      label: "LinkedIn",
      value: "Haura Dzii Fadhlin Effendi",
      href: "https://www.linkedin.com/in/haura-dzii-fadhlin-effendi", // standard URL format placeholder
      icon: <Linkedin className="w-5 h-5 text-primary" />,
      actionText: "Kunjungi Profil",
      copyValue: "https://www.linkedin.com/in/haura-dzii-fadhlin-effendi",
    },
    {
      label: "WhatsApp / Phone",
      value: "+62 895-3529-77785",
      href: "https://wa.me/62895352977785",
      icon: <Phone className="w-5 h-5 text-primary" />,
      actionText: "Kirim Pesan",
      copyValue: "+62895352977785",
    },
    {
      label: "Instagram",
      value: "@hauradzfdhlin",
      href: "https://instagram.com/hauradzfdhlin",
      icon: <Instagram className="w-5 h-5 text-primary" />,
      actionText: "Ikuti",
      copyValue: "hauradzfdhlin",
    },
  ];

  return (
    <section id="contact" className="py-24 bg-white border-t border-slate-200/60">
      <div className="max-w-6xl mx-auto px-6">
        
        {/* Section Heading */}
        <div className="text-center space-y-3 mb-16">
          <span className="text-xs font-bold tracking-widest text-primary uppercase block">
            Kontak
          </span>
          <h2 className="font-sans text-3xl sm:text-4xl font-bold text-charcoal tracking-tight">
            Hubungi Saya & Mari Berkolaborasi
          </h2>
          <p className="text-sm font-normal text-slate-500 max-w-md mx-auto leading-relaxed mt-2">
            Saya terbuka untuk kesempatan magang, kolaborasi riset, proyek rekrutmen, maupun diskusi seputar psikologi industri.
          </p>
          <div className="w-12 h-1 bg-primary mx-auto mt-4 rounded" />
        </div>

        {/* Contact Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto mb-16">
          {contacts.map((contact, index) => (
            <div
              key={index}
              className="bg-white border border-slate-200 p-6 rounded-2xl flex flex-col justify-between hover:shadow-md transition-all duration-200 relative group shadow-sm"
            >
              <div>
                {/* Header card */}
                <div className="flex items-center justify-between mb-4">
                  <div className="bg-blue-50/70 p-2.5 rounded-xl">
                    {contact.icon}
                  </div>
                  
                  {/* Copy Button */}
                  <button
                    onClick={() => handleCopy(contact.copyValue, contact.label)}
                    className="p-1.5 text-slate-400 hover:text-primary rounded-lg hover:bg-slate-50 transition-colors"
                    title={`Salin ${contact.label}`}
                  >
                    {copiedText === contact.label ? (
                      <Check className="w-4 h-4 text-green-600" />
                    ) : (
                      <Copy className="w-4 h-4" />
                    )}
                  </button>
                </div>

                <span className="text-[10px] font-bold text-primary uppercase tracking-wider block mb-1">
                  {contact.label}
                </span>
                <span className="font-sans text-sm sm:text-base font-bold text-charcoal break-words line-clamp-2 block mb-6 tracking-tight">
                  {contact.value}
                </span>
              </div>

              {/* Action Link */}
              <a
                href={contact.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-[11px] font-bold text-primary hover:text-primary-dark transition-colors uppercase tracking-wider mt-auto border-t border-slate-100 pt-4"
              >
                <span>{contact.actionText}</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>

              {/* Toast notifier absolute */}
              {copiedText === contact.label && (
                <div className="absolute top-2 right-12 bg-charcoal text-white text-[10px] py-1 px-2.5 rounded-lg shadow-sm animate-fade-in-up font-medium">
                  Tersalin!
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Footer Credits */}
        <div className="text-center border-t border-slate-200/60 pt-12 max-w-md mx-auto space-y-2">
          <p className="font-sans text-base font-bold text-charcoal tracking-tight">
            Haura Dzii Fadhlin Effendi
          </p>
          <p className="text-xs font-normal text-slate-400">
            &copy; {new Date().getFullYear()} All Rights Reserved. Designed & Crafted with Elegance.
          </p>
        </div>

      </div>
    </section>
  );
}
