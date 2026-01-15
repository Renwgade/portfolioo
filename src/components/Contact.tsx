"use client";

import { personalInfo } from "@/data/portfolio";
import { Github, Linkedin, Mail, MapPin, Phone, Send } from "lucide-react";
import { motion } from "framer-motion";
import Image from "next/image";

export default function Contact() {
  return (
    <section id="contact" className="py-24 relative overflow-hidden">
      {/* Background Overlay */}
      <div className="absolute inset-0 z-0 opacity-10">
        <Image
          src="/david-schultz-6LIqs_kKu3c-unsplash.jpg"
          alt="Contact Background"
          fill
          sizes="100vw"
          unoptimized
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-[#0a0a0a]/90 to-transparent" />
      </div>

      <div className="max-w-4xl mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-[#1e1e1e]/80 backdrop-blur-xl border border-white/10 rounded-3xl p-8 md:p-12 text-center shadow-2xl"
        >
          <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-blue-500 rounded-2xl mx-auto mb-8 flex items-center justify-center shadow-lg shadow-green-500/20">
            <Send className="w-8 h-8 text-white" />
          </div>

          <p className="text-sm font-mono text-green-400/80 mb-3">$ contact --send</p>
          <h2 className="text-3xl md:text-4xl font-bold mb-6 text-white">Get In Touch</h2>
          
          <p className="text-gray-400 mb-10 max-w-lg mx-auto leading-relaxed">
            Currently open to new opportunities. Whether you have a question or just want to say hi, I'll try my best to get back to you!
          </p>

          <div className="flex flex-col items-center gap-4 mb-10">
            {personalInfo.location && (
              <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/5 text-gray-300">
                <MapPin className="w-4 h-4 text-green-400" />
                <span>{personalInfo.location}</span>
              </div>
            )}
            {personalInfo.phone && (
              <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/5 text-gray-300">
                <Phone className="w-4 h-4 text-blue-400" />
                <span>{personalInfo.phone}</span>
              </div>
            )}
          </div>

          <div className="flex justify-center gap-6">
            {[
              { icon: Github, href: personalInfo.github, label: "GitHub" },
              { icon: Linkedin, href: personalInfo.linkedin, label: "LinkedIn" },
              { icon: Mail, href: `mailto:${personalInfo.email}`, label: "Email" },
            ].map((social) => {
              const Icon = social.icon;
              return (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-4 rounded-full bg-white/5 border border-white/5 text-gray-400 hover:text-white hover:bg-white/10 hover:scale-110 transition-all duration-300 group relative"
                  aria-label={social.label}
                >
                  <Icon className="w-6 h-6" />
                  <span className="absolute -bottom-8 left-1/2 -translate-x-1/2 text-xs text-gray-500 opacity-0 group-hover:opacity-100 transition-opacity">
                    {social.label}
                  </span>
                </a>
              );
            })}
          </div>
        </motion.div>
        
        <footer className="text-center text-gray-600 mt-20 font-mono text-sm">
          <p className="flex items-center justify-center gap-2">
            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
            System Status: Operational
          </p>
          <p className="mt-4">© {new Date().getFullYear()} {personalInfo.name}. Built with Next.js & Tailwind CSS.</p>
        </footer>
      </div>
    </section>
  );
}
