"use client";

import { motion } from "framer-motion";
import { Code, Laptop, Zap, Terminal } from "lucide-react";

export function About() {
  return (
    <section id="about" className="py-24 px-6 relative">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row gap-12 items-center">
          <div className="lg:w-1/2">
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="absolute -inset-1 bg-gradient-to-r from-cyan-500 to-purple-600 rounded-2xl blur opacity-25" />
              <div className="relative bg-gray-900 border border-white/10 rounded-2xl p-8 aspect-square flex items-center justify-center overflow-hidden">
                <div className="relative z-10">
                  <div className="w-24 h-24 bg-white/5 rounded-full flex items-center justify-center mb-4">
                    <Code className="w-12 h-12 text-cyan-400" />
                  </div>
                  <p className="text-gray-400 text-center max-w-xs mx-auto">
                    &ldquo;I build things, break things, and build them again.&rdquo;
                  </p>
                </div>
              </div>
            </motion.div>
          </div>

          <div className="lg:w-1/2 space-y-8">
            <div>
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-3xl md:text-4xl font-bold text-white mb-6"
              >
                About Me
              </motion.h2>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="text-gray-400 leading-relaxed text-lg mb-8"
              >
                I&apos;m an Informatics student who enjoys exploring technology,
                experimenting with new tools, and building things with code. I&apos;m
                particularly interested in software development, AI, automation,
                and IoT.
              </motion.p>
            </div>

            <div className="grid grid-cols-2 gap-6">
              {[
                { icon: Code, label: "Coding", desc: "Building with code daily" },
                { icon: Laptop, label: "Learning", desc: "Always exploring new tech" },
                { icon: Zap, label: "Automation", desc: "Making things work smarter" },
                { icon: Terminal, label: "IoT", desc: "Connecting the physical world" },
              ].map((item, idx) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.4 + idx * 0.1 }}
                  className="bg-gray-900/50 border border-white/10 p-6 rounded-xl hover:bg-white/5 transition-colors group"
                >
                  <div className="w-10 h-10 bg-cyan-500/10 rounded-lg flex items-center justify-center mb-4 group-hover:bg-cyan-500/20 transition-colors">
                    <item.icon className="w-5 h-5 text-cyan-400" />
                  </div>
                  <h3 className="text-white font-semibold">{item.label}</h3>
                  <p className="text-sm text-gray-400 mt-2">{item.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}