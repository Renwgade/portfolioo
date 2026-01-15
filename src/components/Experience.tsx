"use client";

import { experience } from "@/data/portfolio";
import { motion } from "framer-motion";

export default function Experience() {
  return (
    <section id="experience" className="py-24 relative">
      <div className="max-w-4xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16 text-center"
        >
          <p className="text-sm font-mono text-green-400/80 mb-3">$ timeline --recent</p>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Education & Experience</h2>
        </motion.div>

        <div className="relative border-l-2 border-white/10 ml-3 space-y-12">
          {experience.map((job, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="relative pl-12"
            >
              {/* Timeline Dot */}
              <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-black border-4 border-blue-500 shadow-[0_0_10px_rgba(59,130,246,0.5)]" />
              
              <div className="bg-[#1e1e1e]/50 backdrop-blur-sm p-6 rounded-2xl border border-white/5 hover:border-white/10 transition-colors">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-4">
                  <h3 className="text-xl font-bold text-white">{job.role}</h3>
                  <span className="text-sm font-mono text-blue-400 bg-blue-500/10 px-3 py-1 rounded-full border border-blue-500/20">
                    {job.period}
                  </span>
                </div>
                
                <div className="text-green-400 font-mono text-sm mb-4 flex items-center gap-2">
                  <span>@</span>
                  {job.company}
                </div>
                
                <p className="text-gray-400 leading-relaxed">
                  {job.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
