"use client";

import { skills } from "@/data/portfolio";
import { motion } from "framer-motion";

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 }
};

export default function Skills() {
  return (
    <section id="skills" className="py-24 relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl -z-10" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-green-500/10 rounded-full blur-3xl -z-10" />

      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16 text-center"
        >
          <p className="text-sm font-mono text-green-400/80 mb-3">$ skills --list</p>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Skills & Tools</h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Technologies I use to build reliable APIs, data-driven apps, and modern web experiences.
          </p>
        </motion.div>
        
        <motion.div 
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {skills.map((skill, idx) => {
            const Icon = skill.icon;
            return (
              <motion.div 
                key={skill.category}
                variants={item}
                whileHover={{ y: -5 }}
                className="group relative p-6 rounded-2xl bg-[#1e1e1e]/50 backdrop-blur-sm border border-white/5 hover:border-white/10 transition-all duration-300 hover:shadow-2xl hover:shadow-green-500/10"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-green-500/5 to-blue-500/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity" />
                
                <div className="relative z-10">
                  <div className="w-12 h-12 rounded-lg bg-white/5 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                    <Icon className="w-6 h-6 text-green-400" />
                  </div>
                  
                  <h3 className="text-xl font-bold text-white mb-4 group-hover:text-green-400 transition-colors">
                    {skill.category}
                  </h3>
                  
                  <div className="flex flex-wrap gap-2">
                    {skill.items.map((tech) => (
                      <span 
                        key={tech} 
                        className="px-3 py-1 text-xs font-mono rounded-full bg-black/50 border border-white/10 text-gray-300 group-hover:border-green-500/30 transition-colors"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
