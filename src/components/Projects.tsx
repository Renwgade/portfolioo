"use client";

import { projects } from "@/data/portfolio";
import { ExternalLink, Terminal, Github } from "lucide-react";
import Image from "next/image";
import { motion } from "framer-motion";

export default function Projects() {
  return (
    <section id="projects" className="py-24 bg-[#0d1117]/50 relative">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16 text-center"
        >
          <p className="text-sm font-mono text-green-400/80 mb-3">$ projects --featured</p>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Projects</h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            A few projects focused on clean architecture, APIs, and real-world problem solving.
          </p>
        </motion.div>

        <div className="grid gap-12">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ delay: index * 0.1 }}
              className="group relative bg-[#1e1e1e]/60 backdrop-blur-md border border-white/5 rounded-2xl overflow-hidden hover:border-green-500/30 transition-all duration-500 hover:shadow-2xl hover:shadow-green-500/5"
            >
              <div className="flex flex-col md:flex-row h-full">
                {/* Image Section */}
                <div className="w-full md:w-2/5 relative h-64 md:h-auto overflow-hidden">
                  {project.image ? (
                    <>
                      <Image
                        src={project.image}
                        alt={project.title}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-700"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#1e1e1e] md:bg-gradient-to-r md:from-transparent md:to-[#1e1e1e] opacity-90" />
                    </>
                  ) : (
                    <div className="w-full h-full bg-[#111] flex items-center justify-center relative overflow-hidden">
                      <div className="absolute inset-0 bg-grid-white/[0.05] bg-[length:20px_20px]" />
                      <Terminal className="w-20 h-20 text-gray-700" />
                    </div>
                  )}
                </div>

                {/* Content Section */}
                <div className="flex-1 p-8 relative">
                  <div className="flex justify-between items-start mb-4">
                    <h3 className="text-2xl font-bold text-white group-hover:text-green-400 transition-colors">
                      {project.title}
                    </h3>
                    <div className="flex gap-3">
                      <a 
                        href={project.link} 
                        className="p-2 rounded-full bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white transition-all"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <Github size={18} />
                      </a>
                      <a 
                        href={project.link} 
                        className="p-2 rounded-full bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white transition-all"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <ExternalLink size={18} />
                      </a>
                    </div>
                  </div>

                  <p className="text-gray-400 mb-8 leading-relaxed">
                    {project.description}
                  </p>

                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mb-8">
                    {project.metrics.map((metric) => (
                      <div key={metric} className="bg-black/40 border border-white/5 p-3 rounded-lg text-center backdrop-blur-sm">
                        <div className="text-green-400 font-bold font-mono text-sm">{metric}</div>
                      </div>
                    ))}
                  </div>

                  <div className="flex flex-wrap gap-2 mt-auto pt-6 border-t border-white/5">
                    {project.tech.map((tech) => (
                      <span key={tech} className="px-3 py-1 text-xs font-mono rounded-full bg-blue-500/10 text-blue-400 border border-blue-500/20">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
