"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Zap, Code, Cpu, Terminal, ArrowRight } from "lucide-react";
import { experiments } from "@/data/portfolio";

const experimentIcons: Record<string, typeof Zap> = {
  "In Progress": Zap,
  Complete: Code,
  Prototype: Cpu,
  Research: Terminal,
};

export function Experiments() {
  return (
    <section id="experiments" className="py-24 px-6 relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-bold text-white mb-4"
          >
            Experiments
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-gray-400"
          >
            Prototypes, playgrounds, dan coba-coba teknis
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {experiments.map((exp) => {
            const Icon = experimentIcons[exp.status] || Zap;
            return (
              <motion.div
                key={exp.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 * exp.id }}
                whileHover={{ y: -6 }}
                className="group relative"
              >
                <div className="bg-gray-900 border border-white/10 rounded-2xl p-6 hover:border-white/30 transition-colors">
                  <div className="flex items-start justify-between mb-4">
                    <h3 className="text-lg font-bold text-white group-hover:text-cyan-400 transition-colors">
                      {exp.name}
                    </h3>
                    <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${
                      exp.status === "Complete"
                        ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20"
                        : exp.status === "In Progress"
                        ? "bg-cyan-500/10 text-cyan-400 border border-cyan-500/20"
                        : exp.status === "Prototype"
                        ? "bg-purple-500/10 text-purple-400 border border-purple-500/20"
                        : "bg-amber-500/10 text-amber-400 border border-amber-500/20"
                    }`}>
                      {exp.status}
                    </span>
                  </div>
                  <p className="text-sm text-gray-400 mb-6">{exp.description}</p>
                  <div className="flex flex-wrap gap-2 mb-6">
                    {exp.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 bg-white/5 border border-white/10 rounded text-[10px] font-medium text-cyan-300 uppercase tracking-tighter"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  <Link
                    href={`/experiments/${exp.slug}`}
                    className="inline-flex items-center gap-2 text-sm font-medium text-cyan-400 hover:text-cyan-300 transition-colors"
                  >
                    Explore <ArrowRight className="w-3 h-3" />
                  </Link>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}